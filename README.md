# Laamun (ร้านละมุน)

A mobile app for a neighbourhood coffee shop. Customers browse the menu, customise drinks, order ahead and pay at the counter. The shop owner can pause orders and hide sold-out items. The app's interface is in Thai.

## Features

**Customers**
- Home screen with today's open/closed status and the full weekly opening hours
- Menu by category (coffee, non-coffee, bakery) with photos; sold-out items are disabled
- Customers can fill the cart while the shop is closed; only checkout waits for opening time
- Drink options with prices: size, sweetness and toppings
- Cart with live totals (base price + options × quantity)
- Checkout with dine-in or takeaway choice; pay at the counter

**Accounts**
- Optional: guests fill in name and phone at checkout; members get them filled in

**Shop owner** (`/owner`, owner role only)
- Open or close the shop manually, or follow the weekly hours
- Hide or show menu items instantly

## Tech stack

- [Expo](https://expo.dev) (SDK 58) with React Native and TypeScript
- [Expo Router](https://docs.expo.dev/router/introduction/) for file-based navigation
- Firebase (JS SDK): Auth (guests sign in anonymously; members use email + password) and Firestore (shop info, menu, user profiles; orders next)

## Project layout

```
src/app/(customer)/   customer screens (tabs: home, menu, account; item, cart, checkout, confirmation)
src/app/owner/        owner dashboard (protected by role)
src/components/       shared UI (ui/Button, Chip, TextField, SectionTitle, MenuCard, CartButton…)
src/context/          auth, shop (hours, open/closed), menu and cart state
src/services/         Firebase setup (web and native auth persistence)
src/data/             starting menu, drink options and hours (seed data)
src/lib/              price, hours and formatting helpers
src/theme/            colour palette and shared styles
```

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in the Firebase web config
npx expo start
```

`.env.local` is not committed. The values come from Firebase console > Project settings > Your apps > Web app.

## Firebase setup (once)

1. Authentication > Sign-in method: enable Email/Password and Anonymous.
2. Firestore > Rules: paste `firestore.rules` and publish.
3. Register an account in the app, then in Firestore > `users/<your uid>` change `role` to `owner`.
4. Open the owner dashboard (บัญชี > แดชบอร์ดร้าน) and press "ตั้งค่าข้อมูลเริ่มต้น" to write the starting menu and hours.

Then open the app in Expo Go, an Android emulator, an iOS simulator or the web browser from the Expo CLI menu.

Checks:

```bash
npx tsc --noEmit
npx expo lint
```
