// Web: getAuth keeps the session in the browser (IndexedDB) by default.
// iOS/Android use firebase.native.ts instead.
import { getAuth } from "firebase/auth";

import { app, db } from "./firebase-app";

export const auth = getAuth(app);
export { app, db };
