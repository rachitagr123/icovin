"use client";
import { ArrowUpRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { products } from "./data";
export function Enquire({ footer = false }: { footer?: boolean }) {
  const path = usePathname();
  const product = products.find(
    (p) =>
      path === "/products/" + p.slug + "/" || path === "/products/" + p.slug,
  );
  const href = product ? "/contact/?product=" + product.slug : "/contact/";
  return footer ? (
    <a href={href}>
      Get in <em>touch</em>
      <ArrowUpRight strokeWidth={1.15} />
    </a>
  ) : (
    <a className="outlineBtn" href={href}>
      Enquire <ArrowUpRight size={17} />
    </a>
  );
}
