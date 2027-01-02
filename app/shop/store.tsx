"use client";
import type { ReactNode } from "react";
import { AuthProvider } from "./auth";
import { CartProvider } from "./cart";
import { CatalogProvider } from "./catalog";
import { CartDrawer } from "./drawer";

export function StoreProvider({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <CatalogProvider>
        <CartProvider>
          {children}
          <CartDrawer />
        </CartProvider>
      </CatalogProvider>
    </AuthProvider>
  );
}
