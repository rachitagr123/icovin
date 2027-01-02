"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { seedCatalog } from "./config";
import { supabase } from "./client";
import type { CatalogProduct } from "./types";

type CatalogState = {
  products: CatalogProduct[];
  deliveryPaise: number;
  ready: boolean;
  reload: () => Promise<void>;
  bySlug: (slug: string) => CatalogProduct | undefined;
};

const CatalogContext = createContext<CatalogState | null>(null);

const fallback: CatalogProduct[] = seedCatalog.map((item, index) => ({
  ...item,
  active: true,
  sort: index + 1,
}));

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<CatalogProduct[]>(fallback);
  const [deliveryPaise, setDelivery] = useState(0);
  const [ready, setReady] = useState(false);

  const reload = async () => {
    const [{ data }, { data: settings }] = await Promise.all([
      supabase
        .from("products")
        .select("id, slug, name, description, goal, image, price_paise, stock, active, sort")
        .eq("active", true)
        .order("sort"),
      supabase.from("settings").select("delivery_fee_paise").eq("id", 1).maybeSingle(),
    ]);
    if (data?.length) setProducts(data as CatalogProduct[]);
    if (settings) setDelivery(settings.delivery_fee_paise ?? 0);
    setReady(true);
  };

  useEffect(() => {
    void reload();
  }, []);

  return (
    <CatalogContext.Provider
      value={{
        products,
        deliveryPaise,
        ready,
        reload,
        bySlug: (slug) => products.find((item) => item.slug === slug),
      }}
    >
      {children}
    </CatalogContext.Provider>
  );
}

export function useCatalog() {
  const ctx = useContext(CatalogContext);
  if (!ctx) throw new Error("useCatalog must be used inside CatalogProvider");
  return ctx;
}
