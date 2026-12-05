import type { AppUser, Role } from "@/types";
import {
  createContext,
  PropsWithChildren,
  use,
  useMemo,
  useState,
} from "react";

/**
 * TEMPORARY stub until Firebase Auth is added.
 *
 * Keep this API (user, role, setRole) when switching to Firebase:
 * - `user` will come from onAuthStateChanged
 * - `role` will come from a custom claim or a Firestore user document
 * - `setRole` is a dev-only helper and should be removed then
 */
type AuthContextValue = {
  user: AppUser | null;
  role: Role;
  setRole: (role: Role) => void;
};

const devUser: AppUser = { uid: "dev-user", displayName: "ลูกค้า" };

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: PropsWithChildren) {
  const [role, setRole] = useState<Role>("customer");
  const value = useMemo(() => ({ user: devUser, role, setRole }), [role]);
  return <AuthContext value={value}>{children}</AuthContext>;
}

export function useAuth() {
  const value = use(AuthContext);
  if (!value) throw new Error("useAuth must be used within AuthProvider");
  return value;
}
