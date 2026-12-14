import { auth, db } from "@/services/firebase";
import { ImageManipulator, SaveFormat } from "expo-image-manipulator";
import * as ImagePicker from "expo-image-picker";
import {
  doc,
  getDoc,
  serverTimestamp,
  writeBatch,
} from "firebase/firestore";

/**
 * Payment slips are small JPEGs saved as text inside Firestore
 * (slips/{orderId}), so the free Spark plan is enough: no Firebase Storage.
 * A Firestore document can hold up to 1 MiB, so the photo is shrunk first.
 */
const MAX_CHARS = 900_000;

/** A picked slip, ready to upload. `dataUri` is also usable as an image source. */
export type PickedSlip = { dataUri: string };

async function shrink(uri: string, width: number, compress: number) {
  const rendered = await ImageManipulator.manipulate(uri)
    .resize({ width })
    .renderAsync();
  const saved = await rendered.saveAsync({
    format: SaveFormat.JPEG,
    compress,
    base64: true,
  });
  return `data:image/jpeg;base64,${saved.base64 ?? ""}`;
}

/** Opens the photo library. Returns null if the customer cancels. */
export async function pickSlip(): Promise<PickedSlip | null> {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ["images"],
    quality: 1,
  });
  if (result.canceled || !result.assets?.length) return null;
  const { uri } = result.assets[0];
  // Slips are mostly text, so a small, compressed copy stays readable.
  for (const [width, compress] of [
    [720, 0.6],
    [560, 0.45],
    [420, 0.35],
  ] as const) {
    const dataUri = await shrink(uri, width, compress);
    if (dataUri.length < MAX_CHARS) return { dataUri };
  }
  throw new Error("slip-too-large");
}

/**
 * Customer: marks their PromptPay order as paid (mock payment),
 * saving the slip with it when one was attached.
 */
export async function confirmPromptPay(orderId: string, slip: PickedSlip | null) {
  const batch = writeBatch(db);
  if (slip) {
    batch.set(doc(db, "slips", orderId), {
      customerId: auth.currentUser?.uid,
      image: slip.dataUri,
      createdAt: serverTimestamp(),
    });
  }
  batch.update(doc(db, "orders", orderId), {
    paid: true,
    paidAt: serverTimestamp(),
    ...(slip ? { hasSlip: true } : {}),
  });
  await batch.commit();
}

/** Owner: loads the slip image of an order, or null if there is none. */
export async function loadSlip(orderId: string): Promise<string | null> {
  const snapshot = await getDoc(doc(db, "slips", orderId));
  return snapshot.exists() ? (snapshot.data().image as string) : null;
}
