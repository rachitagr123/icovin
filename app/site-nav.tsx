"use client";
import { useCollectionUrl } from "./collection-back";
import { usePathname } from "next/navigation";

const nav = [
  ["Collection", "products"],
  ["How strips work", "how-strips-work"],
  ["Our story", "about"],
  ["Compare", "compare"],
  ["FAQ", "faq"],
];
export function SiteLinks({
  mobile = false,
  footer = false,
}: {
  mobile?: boolean;
  footer?: boolean;
}) {
  const collection = useCollectionUrl();
  const current = usePathname().split("/").filter(Boolean);
  const active = (slug: string) =>
    (current[0] ?? "") === slug
      ? current.length > 1
        ? "location"
        : "page"
      : undefined;
  return (
    <>
      {!mobile && (
        <a
          href="/"
          aria-current={active("")}
          className={footer ? undefined : "homeJump"}
        >
          Home
        </a>
      )}
      {(mobile || footer) && (
        <a href="/experience/" aria-current={active("experience")}>
          Strip experience
        </a>
      )}
      {(mobile || footer) && (
        <a href="/ingredients/" aria-current={active("ingredients")}>
          Ingredient guide
        </a>
      )}
      {nav.map(([label, slug]) => (
        <a
          key={slug}
          href={slug === "products" ? collection : "/" + slug + "/"}
          aria-current={active(slug)}
        >
          {label}
        </a>
      ))}
    </>
  );
}
