"use client";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  useSyncExternalStore,
} from "react";
import { MenuItem, MenuSize, parsePrice } from "@/data/menu";

export interface CartItem {
  name: string;
  img: string;
  qty: number;
  size: string;
  price: string;
}

interface CartContextValue {
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
  addToCart: (item: Pick<MenuItem, "name" | "img" | "price">, selectedSize?: MenuSize | null) => void;
  updateQty: (name: string, size: string, delta: number) => void;
  removeItem: (name: string, size: string) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  lastAdded: string | null;
}

const STORAGE_KEY = "grilloo_cart";
const LEGACY_KEY = "several_cart";
const EMPTY_CART: CartItem[] = [];

let cachedRaw: string | null = null;
let cachedCart: CartItem[] = EMPTY_CART;
const listeners = new Set<() => void>();

function emitCartChange() {
  listeners.forEach((listener) => listener());
}

function subscribeCart(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY || e.key === LEGACY_KEY) {
      cachedRaw = null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getCartSnapshot(): CartItem[] {
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ||
      window.localStorage.getItem(LEGACY_KEY);
    if (raw === cachedRaw) return cachedCart;
    cachedRaw = raw;
    if (!raw) {
      cachedCart = EMPTY_CART;
      return cachedCart;
    }
    const parsed = JSON.parse(raw);
    cachedCart = Array.isArray(parsed) ? parsed : EMPTY_CART;
    return cachedCart;
  } catch {
    return EMPTY_CART;
  }
}

function getServerCartSnapshot(): CartItem[] {
  return EMPTY_CART;
}

function persistCart(next: CartItem[]) {
  cachedCart = next;
  try {
    const serialized = JSON.stringify(next);
    cachedRaw = serialized;
    window.localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // Ignore quota / private browsing errors
  }
  emitCartChange();
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const cart = useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    getServerCartSnapshot
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState<string | null>(null);

  const setCart: React.Dispatch<React.SetStateAction<CartItem[]>> = useCallback(
    (action) => {
      const current = getCartSnapshot();
      const next = typeof action === "function" ? action(current) : action;
      persistCart(next);
    },
    []
  );

  useEffect(() => {
    if (!lastAdded) return;
    const timer = window.setTimeout(() => setLastAdded(null), 2600);
    return () => window.clearTimeout(timer);
  }, [lastAdded]);

  const addToCart = useCallback(
    (item: Pick<MenuItem, "name" | "img" | "price">, selectedSize?: MenuSize | null) => {
      const sizeLabel = selectedSize?.label || "Default";
      const unitPrice = String(parsePrice(selectedSize?.price ?? item.price));

      setCart((prev) => {
        const idx = prev.findIndex((i) => i.name === item.name && i.size === sizeLabel);
        if (idx > -1) {
          const updated = [...prev];
          updated[idx] = { ...updated[idx], qty: updated[idx].qty + 1 };
          return updated;
        }
        return [
          ...prev,
          {
            name: item.name,
            img: item.img,
            qty: 1,
            size: sizeLabel,
            price: unitPrice,
          },
        ];
      });

      const label = sizeLabel !== "Default" ? `${item.name} (${sizeLabel})` : item.name;
      setLastAdded(label);
    },
    [setCart]
  );

  const updateQty = useCallback(
    (name: string, size: string, delta: number) => {
      const targetSize = size || "Default";
      setCart((prev) =>
        prev
          .map((i) => {
            const itemSize = i.size || "Default";
            if (i.name === name && itemSize === targetSize) {
              return { ...i, qty: i.qty + delta };
            }
            return i;
          })
          .filter((i) => i.qty > 0)
      );
    },
    [setCart]
  );

  const removeItem = useCallback(
    (name: string, size: string) => {
      const targetSize = size || "Default";
      setCart((prev) =>
        prev.filter((i) => !(i.name === name && (i.size || "Default") === targetSize))
      );
    },
    [setCart]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, [setCart]);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const totalItems = useMemo(
    () => cart.reduce((acc, item) => acc + (item.qty || 0), 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((acc, item) => acc + parsePrice(item.price) * (item.qty || 0), 0),
    [cart]
  );

  const value = useMemo(
    () => ({
      cart,
      setCart,
      addToCart,
      updateQty,
      removeItem,
      clearCart,
      totalItems,
      subtotal,
      isCartOpen,
      openCart,
      closeCart,
      lastAdded,
    }),
    [
      cart,
      setCart,
      addToCart,
      updateQty,
      removeItem,
      clearCart,
      totalItems,
      subtotal,
      isCartOpen,
      openCart,
      closeCart,
      lastAdded,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}