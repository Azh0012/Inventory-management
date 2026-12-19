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

Features
Dashboard: today's sales, profit, number of bills, total stock value, and a list of items that need restocking.
Stock management: add, edit and delete products with category, buying price, selling price, quantity and a custom low-stock limit.
Search and filter: find products by name or category, or show only low and out-of-stock items.
Quick restock: add +5, +10 or +50 units when new stock arrives.
Billing: tap products to build a bill, adjust quantities, and complete the sale. Stock reduces automatically and a sale can't exceed available stock.
Sales history: every bill is saved with its items, total and profit.
Works offline: all data is stored on the device, so no internet or account is needed.

Screenshots
<img width="720" height="1544" alt="WhatsApp Image 2026-12-19 at 9 38 25 AM (1)" src="https://github.com/user-attachments/assets/8a75cb7e-b5e2-4361-80fe-d80e475f76f5" />

