Menu photos
===========

Put one photo per menu item in this folder, named after the item's id:

  brown-sugar-latte.jpg
  iced-matcha.jpg
  dirty.jpg
  orange-black.jpg
  butter-croissant.jpg
  banana-bread.jpg

Format: .jpg, square, about 800x800 px.

After adding a file, register it in src/data/menu-images.ts, e.g.

  "dirty": require("../../assets/images/menu/dirty.jpg"),

Items without a photo show a plain placeholder in the app.
