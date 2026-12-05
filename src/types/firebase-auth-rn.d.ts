// firebase/auth's public types leave out getReactNativePersistence, but the
// React Native build of the SDK (which Metro picks on iOS/Android) exports it.
import type { Persistence, ReactNativeAsyncStorage } from "firebase/auth";

declare module "firebase/auth" {
  export function getReactNativePersistence(
    storage: ReactNativeAsyncStorage,
  ): Persistence;
}
