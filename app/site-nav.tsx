"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCollectionUrl } from "./collection-back";
import { useStrip } from "./strip-route";
import { StripArt } from "./strip-art";
import { compareUrl, groupFrom } from "./filters";

const sections = {
  home: ["Home", ""],
  collection: ["Collection", "products"],
  compare: ["Compare", "compare"],
  how: ["How it works", "how-strips-work"],
  ingredients: ["Ingredients", "ingredients"],
  story: ["Our story", "about"],
  open: ["Watch a strip open", "experience"],
  inside: ["Inside the strip", "science"],
  help: ["Help", "faq"],
  draft: ["Draft an enquiry", "contact"],
  privacy: ["Privacy", "privacy"],
  terms: ["Terms", "terms"],
} as const;
type Destination = keyof typeof sections;
const main: Destination[] = [
  "collection",
  "compare",
  "how",
  "ingredients",
  "story",
];
const directory: [string, Destination[]][] = [
  ["Discover", ["home", "collection", "compare", "story"]],
  ["Learn", ["how", "open", "inside", "ingredients"]],
  ["Support", ["help", "draft", "privacy", "terms"]],
];

function LearnMenu({
  children,
  slug,
  opening,
  inside,
}: {
  children: ReactNode;
  slug: string;
  opening: string;
  inside: string;
}) {
  const [open, setOpen] = useState(false);
  const holder = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const timer = useRef<number>(undefined);
  useEffect(() => {
    const outside = (e: PointerEvent) => {
      if (!holder.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => {
      clearTimeout(timer.current);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);
  return (
    <div
      className="learnMenu"
      ref={holder}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse" && toggle.current?.offsetWidth)
          timer.current = window.setTimeout(() => setOpen(true), 225);
      }}
      onPointerLeave={() => {
        clearTimeout(timer.current);
        if (!holder.current?.contains(document.activeElement)) setOpen(false);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
        if (
          e.key === "ArrowDown" &&
          !(e.target as HTMLElement).closest(".learnPanel")
        ) {
          e.preventDefault();
          setOpen(true);
          requestAnimationFrame(() =>
            holder.current
              ?.querySelector<HTMLAnchorElement>("aside a")
              ?.focus(),
          );
        }
      }}
    >
      {children}
      <button
        onClick={() => {
          clearTimeout(timer.current);
          setOpen(!open);
        }}
        type="button"
        ref={toggle}
        aria-expanded={open}
        aria-label="More about strips"
        aria-controls={open ? "learnPanel" : undefined}
      >
        <ChevronDown size={15} />
      </button>
      {open && (
        <aside
          className="learnPanel"
          id="learnPanel"
          aria-label="Explore the format"
        >
          <a href={opening}>
            <img
              width={540}
              height={675}
              src={"/images/sachets/" + slug + ".webp"}
              alt=""
            />
            <span>
              Watch a strip open<small>From box to sachet</small>
            </span>
            <ArrowUpRight size={18} />
          </a>
          <a href={inside}>
            <StripArt />
            <span>
              Inside the strip<small>How the film dissolves</small>
            </span>
            <ArrowUpRight size={18} />
          </a>
        </aside>
      )}
    </div>
  );
}

export function SiteLinks({
  mobile = false,
  footer = false,
}: {
  mobile?: boolean;
  footer?: boolean;
}) {
  const strip = useStrip(),
    collection = useCollectionUrl(),
    path = usePathname().split("/").filter(Boolean);
  const query = strip ? "?product=" + strip.slug : "";
  function href(id: Destination) {
    if (id === "home") return "/";
    if (id === "collection") return collection;
    if (id === "compare" && path[0] !== "compare")
      return compareUrl(groupFrom(collection.split("?")[1] ?? ""), strip?.slug);
    return (
      "/" +
      sections[id][1] +
      "/" +
      (["how", "inside", "open", "draft"].includes(id) ? query : "")
    );
  }
  const link = (id: Destination) => {
    const [label, slug] = sections[id];
    const active =
      (path[0] ?? "") === slug
        ? path.length > 1
          ? "location"
          : "page"
        : !footer && id === "how" && ["science", "experience"].includes(path[0])
          ? "location"
          : undefined;
    const anchor = (
      <a
        key={id}
        href={href(id)}
        aria-current={active}
        className={id === "home" && !footer ? "homeJump" : undefined}
      >
        {label}
      </a>
    );
    return !footer && !mobile && id === "how" ? (
      <LearnMenu
        key={id}
        slug={strip?.slug ?? "snooz"}
        opening={href("open")}
        inside={href("inside")}
      >
        {anchor}
      </LearnMenu>
    ) : (
      anchor
    );
  };
  if (footer)
    return (
      <>
        {directory.map(([name, links]) => (
          <div key={name}>
            <h3>{name}</h3>
            {links.map(link)}
          </div>
        ))}
      </>
    );
  return (
    <>
      {!mobile && link("home")}
      {main.map(link)}
    </>
  );
}
