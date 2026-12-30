"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Search,
  X,
  BookOpen,
  GalleryHorizontal,
  CircleHelp,
  Mail,
  Columns2,
  FileText,
} from "lucide-react";
import { products, ingredientKey } from "./data";
import { questions } from "./questions";

type Result = {
  name: string;
  note: string;
  href: string;
  pack?: string;
  keywords?: string;
};
const pages: Result[] = [
  {
    name: "Compare strips",
    note: "Compare two strips",
    href: "/compare/",
    keywords: "compare ingredients differences",
  },
  {
    name: "How strips work",
    note: "An illustrated guide",
    href: "/how-strips-work/",
    keywords:
      "sachet ritual pull place dissolve how to use oral films tongue directions",
  },
  {
    name: "Label details",
    note: "Available and pending information",
    href: "/products/#label",
    keywords: "pack fssai license licence warnings safety rda cautions",
  },
  {
    name: "The collection",
    note: "Five supplement strips",
    href: "/products/",
    keywords: "products",
  },
  {
    name: "Our story",
    note: "Why we chose strips",
    href: "/about/",
    keywords: "about icovin india",
  },
  {
    name: "Enquire",
    note: "Prepare a draft",
    href: "/contact/",
    keywords: "contact message support",
  },
  {
    name: "Strip experience",
    note: "Unwrap a strip as you scroll",
    href: "/experience/",
    keywords: "animation dissolve films",
  },
  {
    name: "Home",
    note: "Why Icovin exists",
    href: "/",
    keywords: "mission purpose company",
  },
  {
    name: "Ingredient guide",
    note: "Look up a name on a box",
    href: "/ingredients/",
    keywords: "glossary library dictionary references sources",
  },
  { name: "Privacy", note: "Draft policy", href: "/privacy/" },
  { name: "Terms", note: "Draft policy", href: "/terms/" },
  { name: "Questions and answers", note: "FAQ", href: "/faq/" },
];
function PageIcon({ href }: { href: string }) {
  const Glyph = href.startsWith("/faq")
    ? CircleHelp
    : href.includes("#label")
      ? FileText
      : href.startsWith("/compare")
        ? Columns2
        : href.startsWith("/contact")
          ? Mail
          : href.startsWith("/products")
            ? GalleryHorizontal
            : BookOpen;
  return <Glyph size={21} aria-hidden="true" />;
}
const aliases: Record<string, string> = {
  snooz: "snooze bedtime night",
  visionz: "eyes eyesight eye care",
  sparkz: "sparks coffee",
  wingz: "wings ab fortis",
  twelvz: "twelve b12",
};
const designs: Result[] = products.map((p) => ({
  name: p.name,
  note: p.goal,
  href: "/products/" + p.slug + "/",
  pack: p.slug,
  keywords: [
    p.motif,
    p.flavour,
    "oral film films strip strips sachet sachets supplements",
    aliases[p.slug],
    p.strips ? p.strips + " strips sachets" : "",
    ...p.ingredients.map(([name]) => name),
  ].join(" "),
}));
const index: Result[] = [
  ...designs,
  ...products.flatMap((p) =>
    p.ingredients.map(([name, amount]) => ({
      name,
      note: p.name + " · Ingredients" + (amount ? " · " + amount : ""),
      keywords: name === "Methylcobalamin" ? "vitamin b12" : "",
      href:
        "/products/" +
        p.slug +
        "/?ingredient=" +
        ingredientKey(name) +
        "#inside",
      pack: p.slug,
    })),
  ),
  ...pages,
  ...questions.map((q) => ({
    name: q.question,
    note: "FAQ",
    href: "/faq/#" + q.id,
    keywords: q.answer,
  })),
];
const suggestions = [designs[0], designs[1], pages[0], pages[1], pages[2]];
const normalize = (s: string) =>
  s
    .toLowerCase()
    .replace(/[,](?=\d{3})/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

function find(text: string) {
  if (!text.trim()) return suggestions;
  const term = normalize(text)
    .replace(/\bcaffiene\b/g, "caffeine")
    .replace(/\bb 12\b/g, "b12");
  if (!term) return [];
  const meaningful = term
    .split(" ")
    .filter((w) => !["for", "a", "the", "my"].includes(w));
  const words = meaningful.length ? meaningful : term.split(" ");
  return index
    .map((item) => {
      const title = normalize(item.name);
      const body = normalize([item.name, item.note, item.keywords].join(" "));
      const matches = words.every(
        (word) =>
          body.includes(word) || body.replaceAll(" ", "").includes(word),
      );
      const score =
        title === term
          ? 4
          : title.startsWith(term)
            ? 3
            : title.includes(term)
              ? 2
              : matches
                ? item.pack && !item.href.includes("?ingredient")
                  ? 1.5
                  : 1
                : 0;
      return { item, score };
    })
    .filter((hit) => hit.score)
    .sort((a, b) => b.score - a.score)
    .map((hit) => hit.item);
}
export function Find() {
  const popup = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const [value, update] = useState("");
  const clear = () => {
    update("");
    field.current?.focus();
    if (results.current) results.current.scrollTop = 0;
  };
  const hits = find(value);
  const open = () => {
    // A native dialog can dispatch its old close event after the next open.
    // Reset here so a quick second search never loses the typed query.
    update("");
    if (results.current) results.current.scrollTop = 0;
    popup.current?.showModal();
    field.current?.focus();
  };
  useEffect(() => {
    const shortcut = (e: KeyboardEvent) => {
      if (
        (e.ctrlKey || e.metaKey) &&
        e.key.toLowerCase() === "k" &&
        !document.querySelector("dialog[open]")
      ) {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  return (
    <>
      <button
        className="findTrigger"
        aria-haspopup="dialog"
        aria-label="Search Icovin"
        title="Search (Ctrl or ⌘ K)"
        aria-keyshortcuts="Control+k Meta+k"
        onClick={open}
      >
        <Search size={22} />
      </button>
      <dialog
        className="finder"
        ref={popup}
        aria-label="Search Icovin"
        onClick={(e) => {
          if (e.target === e.currentTarget) popup.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
          const links = Array.from(results.current!.querySelectorAll("a"));
          const targets = [field.current!, ...links];
          const i = targets.findIndex((el) => el === document.activeElement);
          if (i < 0) return;
          e.preventDefault();
          targets[
            (i + (e.key === "ArrowDown" ? 1 : -1) + targets.length) %
              targets.length
          ].focus();
        }}
      >
        <div className="findSheet">
          <div className="findBar">
            <Search aria-hidden="true" />
            <input
              ref={field}
              autoComplete="off"
              aria-label="Search products, ingredients and questions"
              placeholder="Search Icovin"
              value={value}
              onChange={(e) => {
                update(e.target.value);
                results.current!.scrollTop = 0;
              }}
              enterKeyHint="go"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.nativeEvent.isComposing)
                  results.current?.querySelector("a")?.click();
              }}
            />
            {value.trim() && hits.length > 0 && (
              <button
                className="clearQuery"
                aria-label="Clear search"
                onClick={clear}
              >
                Clear
              </button>
            )}
            <button
              aria-label="Close search"
              onClick={() => popup.current?.close()}
            >
              <X />
            </button>
          </div>
          <p role="status">
            {value.trim()
              ? hits.length + " " + (hits.length === 1 ? "result" : "results")
              : "Suggested"}
          </p>
          <div className="findList" ref={results}>
            {hits.map((hit) => (
              <a
                href={hit.href}
                key={hit.href}
                onClick={(e) => {
                  if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
                  popup.current?.close();
                  const next = e.currentTarget;
                  if (
                    next.pathname === location.pathname &&
                    next.hash &&
                    next.hash === location.hash
                  )
                    window.dispatchEvent(new Event("hashchange"));
                }}
              >
                {hit.pack ? (
                  <img
                    src={"/images/thumbnails/" + hit.pack + ".webp"}
                    alt=""
                    width="34"
                    height="43"
                    loading="lazy"
                  />
                ) : (
                  <PageIcon href={hit.href} />
                )}
                <span>
                  {hit.name}
                  <small>{hit.note}</small>
                </span>
                <ArrowUpRight size={19} />
              </a>
            ))}
            {!hits.length && (
              <div className="noResults">
                <p>Try a product, an ingredient or a question.</p>
                <button onClick={clear}>Clear search</button>
              </div>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
