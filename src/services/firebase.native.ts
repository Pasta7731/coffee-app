// iOS/Android: keep the session in AsyncStorage so users stay signed in.
// The web version is firebase.ts.
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  Auth,
  getAuth,
  getReactNativePersistence,
  initializeAuth,
} from "firebase/auth";

import { app, db } from "./firebase-app";

function createAuth(): Auth {
  try {
    return initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch {
    // Already initialised (fast refresh).
    return getAuth(app);
  }
}

export const auth = createAuth();
export { app, db };
