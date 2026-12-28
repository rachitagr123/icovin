"use client";
import { useState, useRef } from "react";
import { Enquire } from "./enquire";
import { Menu, X } from "lucide-react";
export function MenuButton({ children }: { children: React.ReactNode }) {
  const [open, set] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  return (
    <div
      className="mobile"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          button.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(false);
      }}
    >
      <button
        ref={button}
        aria-label="Menu"
        aria-expanded={open}
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      {open && (
        <nav onClick={() => set(false)}>
          {children}
          <Enquire />
        </nav>
      )}
    </div>
  );
}
