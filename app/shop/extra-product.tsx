"use client";
import { useEffect, useState } from "react";
import { AddToCart } from "./add-to-cart";
import { useCatalog } from "./catalog";
import type { CatalogProduct } from "./types";

export function ExtraProduct() {
  const { bySlug, ready } = useCatalog();
  const [slug, setSlug] = useState("");
  useEffect(() => {
    setSlug(new URLSearchParams(location.search).get("slug") || "");
  }, []);
  const product: CatalogProduct | undefined = slug ? bySlug(slug) : undefined;
  if (!ready) {
    return (
      <section className="storePage">
        <h1>Product</h1>
        <p>Loading…</p>
      </section>
    );
  }
  if (!product) {
    return (
      <section className="storePage">
        <h1>Product</h1>
        <p>That product is not available.</p>
      </section>
    );
  }
  return (
    <section className="storePage">
      <h1>{product.name}</h1>
      <p>{product.goal}</p>
      <img src={product.image} alt="" width={280} height={350} />
      <p>{product.description}</p>
      <AddToCart slug={product.slug} />
    </section>
  );
}
