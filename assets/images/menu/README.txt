Menu photos
===========

One photo per menu item, named after the item's id. The files here now are
placeholders (coloured card with the item's name). Replace each one with a
real photo using the SAME file name:

  brown-sugar-latte.jpg
  iced-matcha.jpg
  dirty.jpg
  orange-black.jpg
  butter-croissant.jpg
  banana-bread.jpg

Format: .jpg, square, about 800x800 px. Reload the app after replacing.

New menu item? Add <id>.jpg here and one line in src/data/menu-images.ts:

  "new-item-id": require("../../assets/images/menu/new-item-id.jpg"),
