"use client";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartLine } from "./types";

const KEY = "icovin-cart";

type CartState = {
  lines: CartLine[];
  count: number;
  ready: boolean;
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartState | null>(null);

function readCart(): CartLine[] {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setLines(readCart());
    setReady(true);
  }, []);

  const save = (next: CartLine[]) => {
    setLines(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  };

  const value = useMemo<CartState>(
    () => ({
      lines,
      count: lines.reduce((sum, line) => sum + line.qty, 0),
      ready,
      open,
      setOpen,
      add: (slug, qty = 1) => {
        save(
          lines.some((line) => line.slug === slug)
            ? lines.map((line) =>
                line.slug === slug ? { ...line, qty: line.qty + qty } : line,
              )
            : [...lines, { slug, qty }],
        );
        setOpen(true);
      },
      setQty: (slug, qty) => {
        save(
          qty < 1
            ? lines.filter((line) => line.slug !== slug)
            : lines.map((line) => (line.slug === slug ? { ...line, qty } : line)),
        );
      },
      remove: (slug) => save(lines.filter((line) => line.slug !== slug)),
      clear: () => save([]),
    }),
    [lines, open, ready],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
