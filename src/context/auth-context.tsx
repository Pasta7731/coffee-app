import { auth, db } from "@/services/firebase";
import type { AppUser, Role, UserProfile } from "@/types";
import {
  createUserWithEmailAndPassword,
  EmailAuthProvider,
  linkWithCredential,
  onAuthStateChanged,
  signInAnonymously,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  User,
} from "firebase/auth";
import { doc, onSnapshot, serverTimestamp, setDoc } from "firebase/firestore";
import {
  createContext,
  PropsWithChildren,
  use,
  useEffect,
  useMemo,
  useState,
} from "react";

type RegisterInput = {
  email: string;
  password: string;
  displayName: string;
  phone: string;
};

type AuthContextValue = {
  /** null only while starting up. Guests are signed in anonymously. */
  user: AppUser | null;
  /** users/{uid}; null for guests or before it loads. */
  profile: UserProfile | null;
  role: Role;
  /** True until the first auth state is known. */
  loading: boolean;
  register: (input: RegisterInput) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  /** Signs out; the app then continues as a guest. */
  logout: () => Promise<void>;
};

const toAppUser = (user: User): AppUser => ({
  uid: user.uid,
  isGuest: user.isAnonymous,
  email: user.email,
});

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<AppUser | null>(null);
  // Tagged with its uid so a previous user's profile is never shown.
  const [profile, setProfile] = useState<{
    uid: string;
    data: UserProfile | null;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  // Keep everyone signed in: guests get an anonymous account.
  useEffect(
    () =>
      onAuthStateChanged(auth, (firebaseUser) => {
        if (firebaseUser) {
          setUser(toAppUser(firebaseUser));
          setLoading(false);
          return;
        }
        setUser(null);
        signInAnonymously(auth).catch((error) => {
          console.warn("Anonymous sign-in failed", error);
          setLoading(false);
        });
      }),
    [],
  );

  // Live profile (name, phone, role) for signed-in members.
  const uid = user && !user.isGuest ? user.uid : null;
  useEffect(() => {
    if (!uid) return;
    return onSnapshot(
      doc(db, "users", uid),
      (snapshot) =>
        setProfile({
          uid,
          data: snapshot.exists() ? (snapshot.data() as UserProfile) : null,
        }),
      (error) => console.warn("Profile listener failed", error),
    );
  }, [uid]);

  const value = useMemo<AuthContextValue>(() => {
    const memberProfile = uid && profile?.uid === uid ? profile.data : null;
    return {
      user,
      profile: memberProfile,
      role: memberProfile?.role ?? "customer",
      loading,
      register: async ({ email, password, displayName, phone }) => {
        const current = auth.currentUser;
        // A guest keeps the same uid when they register.
        const credential =
          current && current.isAnonymous
            ? await linkWithCredential(
                current,
                EmailAuthProvider.credential(email, password),
              )
            : await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(credential.user, { displayName });
        await setDoc(doc(db, "users", credential.user.uid), {
          displayName,
          phone,
          role: "customer",
          createdAt: serverTimestamp(),
        });
        // Linking doesn't fire onAuthStateChanged, so refresh by hand.
        setUser(toAppUser(credential.user));
      },
      login: async (email, password) => {
        const credential = await signInWithEmailAndPassword(
          auth,
          email,
          password,
        );
        setUser(toAppUser(credential.user));
      },
      logout: async () => {
        await signOut(auth);
      },
    };
  }, [user, uid, profile, loading]);

  return <AuthContext value={value}>{children}</AuthContext>;
}

export function useAuth() {
  const value = use(AuthContext);
  if (!value) throw new Error("useAuth must be used within AuthProvider");
  return value;
}
