# Stockwise — Inventory Management

Stockwise is a frontend-only inventory management app built with React Native and Expo. It runs on iOS, Android, and web, and uses local in-memory sample data; product changes are not persisted between app restarts.

## Get started

```bash
npm install
npm start
```

Use the Expo CLI prompts to open the app in a simulator or Expo Go. To run the web version:

```bash
npm run web
```

## Included frontend features

- Inventory dashboard with stock value, product, and unit summaries
- Search products by name, SKU, or category
- Filter inventory by stock status
- Add products with duplicate-SKU and field validation
- Adjust stock counts and see low-stock indicators update immediately

## Checks

```bash
npm run lint
npx tsc --noEmit
npx expo-doctor
```

## Features

- Dashboard: today's sales, profit, number of bills, total stock value, and a list of items that need restocking.
- Stock management: add, edit and delete products with category, buying price, selling price, quantity and a custom low-stock limit.
- Search and filter: find products by name or category, or show only low and out-of-stock items.
- Quick restock: add +5, +10 or +50 units when new stock arrives.
- Billing: tap products to build a bill, adjust quantities, and complete the sale. Stock reduces automatically and a sale can't exceed available stock.
- Sales history: every bill is saved with its items, total and profit.
- Works offline: all data is stored on the device, so no internet or account is needed.

## Screenshots

<img width="720" height="1544" alt="WhatsApp Image 2026-12-19 at 9 38 25 AM (1)" src="https://github.com/user-attachments/assets/8a75cb7e-b5e2-4361-80fe-d80e475f76f5" />

<img width="720" height="1544" alt="WhatsApp Image 2026-12-19 at 9 38 25 AM (2)" src="https://github.com/user-attachments/assets/c00e826e-af5c-44d3-ae43-bdb0b935e61f" />

<img width="720" height="1544" alt="WhatsApp Image 2026-12-19 at 9 38 25 AM" src="https://github.com/user-attachments/assets/5e114a8e-6fd1-442e-991e-c14a6f5df26a" />

## Tech Stack

- React Native with Expo
- React Navigation (bottom tabs and native stack)
- AsyncStorage for local data
- React Context API for state management

## Project Structure
-ShopStock/
├── App.js                     # Navigation setup and app entry
└── src/
    ├── theme.js               # Colors and currency formatter
    ├── InventoryContext.js    # State, storage and business logic
    ├── components/
    │   └── ProductRow.js      # Reusable product list item
    └── screens/
        ├── DashboardScreen.js
        ├── InventoryScreen.js
        ├── ProductFormScreen.js
        ├── SellScreen.js
        └── HistoryScreen.js
## Getting Started
- Prerequisites
- Node.js (LTS version)
- The Expo Go app on your phone (Play Store or App Store), or an Android/iOS emulator
## Installation
bash
# 1. Clone the repository
git clone https://github.com/<your-username>/ShopStock.git
cd ShopStock

# 2. Install dependencies
npm install

# 3. Start the development server
npx expo start

Scan the QR code with Expo Go (your phone and computer should be on the same Wi-Fi). If the QR code doesn't connect, use:

bash
npx expo start --tunnel
Starting from scratch instead

If you are recreating the project from the source files only:

## bash
- npx create-expo-app@latest ShopStock --template blank
cd ShopStock
- npx expo install @react-native-async-storage/async-storage react-native-screens react-native-safe-area-context
npm install @react-navigation/native @react-navigation/bottom-tabs @react-navigation/native-stack

Then replace App.js and add the src folder from this repo.

## How to Use
- Open Stock and tap + to add your products with prices and quantity.
- When new items arrive, tap the small + on a product to restock it.
- Open New sale, tap products to add them to the bill, then tap Complete sale.
- Check Today for sales, profit and low-stock warnings, and Sales history for past bills.
## Roadmap
[ ] Barcode scanning for products and billing
[ ] Shareable PDF bills
[ ] Cloud backup and multi-device sync
[ ] Customer and supplier records
[ ] Reports by week and month
[ ] Hindi language support



