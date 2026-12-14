import { menuImages } from "@/data/menu-images";
import { db } from "@/services/firebase";
import type { MenuItem, MenuItemDoc } from "@/types";
import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
} from "firebase/firestore";
import {
  createContext,
  PropsWithChildren,
  use,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

type MenuContextValue = {
  /** Every item, hidden ones included, in sortOrder. */
  items: MenuItem[];
  /** True until the menu has been read once. */
  loading: boolean;
  /** Set when the menu couldn't be read. */
  error: boolean;
  findItem: (id: string | undefined) => MenuItem | undefined;
  /** Owner only: shows or hides an item for customers. */
  setAvailable: (id: string, available: boolean) => Promise<void>;
};

const MenuContext = createContext<MenuContextValue | null>(null);

const toMenuItem = (id: string, data: MenuItemDoc): MenuItem => {
  const { imageUrl, ...rest } = data;
  return {
    ...rest,
    id,
    optionGroups: rest.optionGroups ?? [],
    // Uploaded photo first, then a bundled one (see menu-images.ts).
    image: imageUrl || menuImages[id],
  };
};

/** Live menu from Firestore (menuItems collection). */
export function MenuProvider({ children }: PropsWithChildren) {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(
    () =>
      onSnapshot(
        query(collection(db, "menuItems"), orderBy("sortOrder")),
        (snapshot) => {
          setItems(
            snapshot.docs.map((entry) =>
              toMenuItem(entry.id, entry.data() as MenuItemDoc),
            ),
          );
          setError(false);
          setLoading(false);
        },
        (listenError) => {
          console.warn("Menu listener failed", listenError);
          setError(true);
          setLoading(false);
        },
      ),
    [],
  );

  const findItem = useCallback(
    (id: string | undefined) => items.find((item) => item.id === id),
    [items],
  );

  const value = useMemo<MenuContextValue>(
    () => ({
      items,
      loading,
      error,
      findItem,
      setAvailable: (id, available) =>
        updateDoc(doc(db, "menuItems", id), { available }),
    }),
    [items, loading, error, findItem],
  );

  return <MenuContext value={value}>{children}</MenuContext>;
}

export function useMenu() {
  const value = use(MenuContext);
  if (!value) throw new Error("useMenu must be used within MenuProvider");
  return value;
}
