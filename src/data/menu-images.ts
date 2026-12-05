import type { MenuImage } from "@/types";

/**
 * Menu photos, keyed by menu item id.
 *
 * To add a photo: put `<id>.jpg` (square, about 800x800) in
 * assets/images/menu/ and add a line here, for example:
 *
 *   "brown-sugar-latte": require("../../assets/images/menu/brown-sugar-latte.jpg"),
 *
 * Items without a photo show a plain placeholder. Later, with Firebase,
 * the value can be a download URL string instead of require(...).
 *
 * Only list files that exist: require() of a missing file breaks the build.
 */
export const menuImages: Partial<Record<string, MenuImage>> = {};
