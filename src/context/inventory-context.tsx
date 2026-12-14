import { createContext, useContext, useMemo, useState } from 'react';
import type { PropsWithChildren } from 'react';

export type Product = {
  id: string;
  name: string;
  sku: string;
  category: string;
  quantity: number;
  price: number;
  emoji: string;
};

const initialProducts: Product[] = [
  { id: '1', name: 'Wireless Headphones', sku: 'WH-2048', category: 'Electronics', quantity: 24, price: 89.99, emoji: '🎧' },
  { id: '2', name: 'Ceramic Coffee Mug', sku: 'CM-1092', category: 'Home & Living', quantity: 8, price: 18.5, emoji: '☕' },
  { id: '3', name: 'Everyday Backpack', sku: 'EB-3110', category: 'Accessories', quantity: 36, price: 54, emoji: '🎒' },
  { id: '4', name: 'Desk Plant Set', sku: 'DP-0581', category: 'Home & Living', quantity: 5, price: 26.75, emoji: '🪴' },
  { id: '5', name: 'Insulated Water Bottle', sku: 'WB-7702', category: 'Accessories', quantity: 18, price: 32, emoji: '🧴' },
  { id: '6', name: 'Bluetooth Speaker', sku: 'BS-1480', category: 'Electronics', quantity: 3, price: 64.99, emoji: '🔊' },
];

type InventoryContextValue = {
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateQuantity: (id: string, change: number) => void;
};

const InventoryContext = createContext<InventoryContextValue | null>(null);

export function InventoryProvider({ children }: PropsWithChildren) {
  const [products, setProducts] = useState(initialProducts);

  const value = useMemo(
    () => ({
      products,
      addProduct: (product: Omit<Product, 'id'>) => {
        setProducts((current) => [{ ...product, id: Date.now().toString() }, ...current]);
      },
      updateQuantity: (id: string, change: number) => {
        setProducts((current) =>
          current.map((product) =>
            product.id === id
              ? { ...product, quantity: Math.max(0, product.quantity + change) }
              : product,
          ),
        );
      },
    }),
    [products],
  );

  return <InventoryContext.Provider value={value}>{children}</InventoryContext.Provider>;
}

export function useInventory() {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error('useInventory must be used within an InventoryProvider');
  }
  return context;
}
