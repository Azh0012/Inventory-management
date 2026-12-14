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
