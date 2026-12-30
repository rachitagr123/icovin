"use client";
import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { collectionUrl, groupFrom } from "./filters";
export function useCollectionUrl() {
  const [href, set] = useState("/products/");
  useEffect(() => {
    const update = () => set(collectionUrl(groupFrom(location.search)));
    update();
    window.addEventListener("popstate", update);
    window.addEventListener("collectionchange", update);
    return () => {
      window.removeEventListener("popstate", update);
      window.removeEventListener("collectionchange", update);
    };
  }, []);
  return href;
}
export function CollectionBack() {
  const href = useCollectionUrl();
  return (
    <a className="back" href={href}>
      <ArrowLeft size={18} /> Collection
    </a>
  );
}
