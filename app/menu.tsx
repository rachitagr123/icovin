"use client";
import { useState, useRef, useEffect } from "react";
import { Enquire } from "./enquire";
import { Menu, X } from "lucide-react";
export function MenuButton({ children }: { children: React.ReactNode }) {
  const [open, set] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) set(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  return (
    <div
      className="mobile"
      ref={root}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          button.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          set(false);
      }}
    >
      <button
        ref={button}
        aria-label="Menu"
        aria-expanded={open}
        aria-controls={open ? "mobile-nav" : undefined}
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" onClick={() => set(false)}>
          {children}
          <Enquire />
        </nav>
      )}
    </div>
  );
}
