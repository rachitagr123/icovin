"use client";
import { useState, useEffect } from "react";
import { products, type Product } from "./data";

// Keep a selected carton in shareable URLs, without browser storage.
export function selectStrip(slug: string, chapter = "") {
  const url = new URL(location.href);
  url.searchParams.set("product", slug);
  url.hash = chapter;
  history.replaceState(history.state, "", url);
  window.dispatchEvent(new Event("stripchange"));
}

export function useStrip() {
  const [product, set] = useState<Product>();
  useEffect(() => {
    const read = () => {
      const q = new URLSearchParams(location.search);
      const [, route, pack] = location.pathname.split("/");
      const fallback =
        !route || route === "science"
          ? "visionz"
          : route === "experience" || route === "how-strips-work"
            ? "snooz"
            : "";
      const slug =
        (route === "products" && pack) || q.get("product") || q.get("left");
      set(
        products.find((p) => p.slug === slug) ??
          products.find((p) => p.slug === fallback),
      );
    };
    read();
    window.addEventListener("stripchange", read);
    window.addEventListener("popstate", read);
    return () => {
      window.removeEventListener("stripchange", read);
      window.removeEventListener("popstate", read);
    };
  }, []);
  return product;
}
