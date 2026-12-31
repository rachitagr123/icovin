"use client";
import { ArrowUpRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { useStrip } from "./strip-route";
export function Enquire({ footer = false }: { footer?: boolean }) {
  const path = usePathname(),
    strip = useStrip();
  if (!footer)
    return (
      <a
        className="outlineBtn"
        href="/faq/"
        aria-current={path === "/faq/" ? "page" : undefined}
      >
        Help <ArrowUpRight size={17} aria-hidden="true" />
      </a>
    );
  const pack = path.startsWith("/products/") && strip;
  const compare = path === "/products/" && !pack;
  return (
    <a
      href={
        pack
          ? "/compare/?left=" + strip.slug + "#ingredients"
          : compare
            ? "/compare/"
            : "/products/"
      }
    >
      {pack || compare ? (
        <>
          Compare <em>strips</em>
        </>
      ) : (
        <>
          Explore <em>our strips</em>
        </>
      )}
      <ArrowUpRight aria-hidden="true" strokeWidth={1.15} />
    </a>
  );
}
