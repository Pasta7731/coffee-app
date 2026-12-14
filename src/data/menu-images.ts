import type { MenuImage } from "@/types";

/**
 * Menu photos, keyed by menu item id.
 *
 * The files in assets/images/menu/ are PLACEHOLDERS for now. To use a real
 * photo, replace `<id>.jpg` there with your own (same file name, square,
 * about 800x800) and reload the app. Nothing here needs to change.
 *
 * For a new menu item, add its photo to that folder and a line below.
 * An `imageUrl` saved on the item in Firestore is shown instead, if set.
 *
 * Only list files that exist: require() of a missing file breaks the build.
 */
export const menuImages: Partial<Record<string, MenuImage>> = {
  "brown-sugar-latte": require("../../assets/images/menu/brown-sugar-latte.jpg"),
  "iced-matcha": require("../../assets/images/menu/iced-matcha.jpg"),
  dirty: require("../../assets/images/menu/dirty.jpg"),
  "orange-black": require("../../assets/images/menu/orange-black.jpg"),
  "butter-croissant": require("../../assets/images/menu/butter-croissant.jpg"),
  "banana-bread": require("../../assets/images/menu/banana-bread.jpg"),
};
