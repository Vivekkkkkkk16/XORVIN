/**
 * CartContext — frontend-only cart state.
 * PERFORMANCE: stable context value, memoized handlers, no re-renders from unrelated state.
 */
import { createContext, useContext, useState, useCallback, useMemo, ReactNode } from "react";

export type CartItem = {
  id: string;
  title: string;
  price: string;
  priceNum: number;
};

type CartContextValue = {
  items: CartItem[];
  count: number;
  total: number;
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  hasItem: (id: string) => boolean;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
};

const CartContext = createContext<CartContextValue>({
  items: [], count: 0, total: 0,
  addItem: () => {}, removeItem: () => {}, hasItem: () => false,
  isOpen: false, openCart: () => {}, closeCart: () => {}, toggleCart: () => {},
});

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const addItem = useCallback((item: CartItem) => {
    setItems(prev => prev.find(i => i.id === item.id) ? prev : [...prev, item]);
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems(prev => prev.filter(i => i.id !== id));
  }, []);

  const hasItem = useCallback((id: string) => items.some(i => i.id === id), [items]);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const toggleCart = useCallback(() => setIsOpen(v => !v), []);

  const count = items.length;
  const total = items.reduce((acc, i) => acc + i.priceNum, 0);

  const value = useMemo(() => ({
    items, count, total, addItem, removeItem, hasItem,
    isOpen, openCart, closeCart, toggleCart,
  }), [items, count, total, addItem, removeItem, hasItem, isOpen, openCart, closeCart, toggleCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
