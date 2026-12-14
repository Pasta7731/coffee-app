import { router } from "expo-router";

/**
 * Goes back after login / register. When the screen was opened with nothing
 * underneath (e.g. the app reopened straight on /login), there is nothing to
 * go back to, so open the home screen instead of failing with GO_BACK.
 */
export function goBackOrHome() {
  if (router.canGoBack()) router.back();
  else router.replace("/");
}
