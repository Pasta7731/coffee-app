# ร้านละมุน — Coffee App

A mobile app for a neighbourhood coffee shop. Customers browse the menu, customise drinks, order ahead and pay at the counter. The shop owner can pause orders and hide sold-out items. The app's interface is in Thai.

## Features

**Customers**
- Home screen with today's open/closed status and the full weekly opening hours
- Menu by category (coffee, non-coffee, bakery) with photos; sold-out items are disabled
- Customers can fill the cart while the shop is closed; only checkout waits for opening time
- Drink options with prices: size, sweetness and toppings
- Cart with live totals (base price + options × quantity)
- Checkout with dine-in or takeaway choice; pay at the counter

**Shop owner** (`/owner`, owner role only)
- Open or close the shop manually, or follow the weekly hours
- Hide or show menu items instantly

## Tech stack

- [Expo](https://expo.dev) (SDK 58) with React Native and TypeScript
- [Expo Router](https://docs.expo.dev/router/introduction/) for file-based navigation
- Planned: Firebase (Auth for sign-in and roles, Firestore for menu, orders and shop status). Today `src/context/auth-context.tsx` is a local stub with a dev-only role switch on the account screen.

## Project layout

```
src/app/(customer)/   customer screens (tabs: home, menu, account; item, cart, checkout, confirmation)
src/app/owner/        owner dashboard (protected by role)
src/components/       shared UI (ui/Button, Chip, TextField, SectionTitle, MenuCard, CartButton…)
src/context/          cart, shop (hours, pause, availability) and auth state
src/data/             menu, drink options and shop hours
src/lib/              price, hours and formatting helpers
src/theme/            colour palette and shared styles
```

## Run it

```bash
npm install
npx expo start
```

Then open the app in Expo Go, an Android emulator, an iOS simulator or the web browser from the Expo CLI menu.

Checks:

```bash
npx tsc --noEmit
npx expo lint
```
