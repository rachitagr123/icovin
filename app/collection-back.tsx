"use client";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { products } from "./data";
import { palette } from "./objects";
import { collectionUrl, groupFrom, filterQuery, matchesGroup } from "./filters";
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

export function useCollectionGroup() {
  const url = useCollectionUrl();
  return groupFrom(url.split("?")[1] || "");
}

export function NextProduct({ slug }: { slug: string }) {
  const group = useCollectionGroup();
  const selected = products.filter((p) => matchesGroup(p, group));
  const index = selected.findIndex((p) => p.slug === slug);
  if (selected.length < 2 || index === -1)
    return (
      <a className="allStripsBack" href="/products/">
        Explore all five strips <ArrowUpRight />
      </a>
    );
  const next = selected[(index + 1) % selected.length];
  return (
    <a
      className="nextProduct"
      href={"/products/" + next.slug + "/" + filterQuery(group)}
      style={palette(next)}
    >
      <span>{group ? "Next in this selection" : "Next in the collection"}</span>
      <em>
        {next.name} <ArrowUpRight />
      </em>
      <img
        loading="lazy"
        src={"/images/thumbnails/" + next.slug + ".webp"}
        alt=""
        width="388"
        height="485"
      />
    </a>
  );
}
