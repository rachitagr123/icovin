"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useRef,
  type ReactNode,
} from "react";
import { products } from "./data";

type Selection = [number, React.Dispatch<React.SetStateAction<number>>];
const SelectionContext = createContext<Selection | null>(null);

// A visitor can enter the range from either side of the scroll story.
export function CollectionSelection({ children }: { children: ReactNode }) {
  const selection = useState(0);
  const [selected, select] = selection;
  const last = useRef(0);
  useEffect(() => {
    const slug = new URLSearchParams(location.search).get("product");
    const index = products.findIndex((p) => p.slug === slug);
    if (index >= 0) select(index);
  }, [select]);
  useEffect(() => {
    if (last.current === selected) return;
    last.current = selected;
    const url = new URL(location.href);
    url.searchParams.set("product", products[selected].slug);
    history.replaceState(history.state, "", url);
    window.dispatchEvent(new Event("stripchange"));
  }, [selected]);
  return (
    <SelectionContext.Provider value={selection}>
      {children}
    </SelectionContext.Provider>
  );
}
export function useEdition() {
  const local = useState(0);
  const [index, select] = useContext(SelectionContext) ?? local;
  return [
    index,
    (step: number) =>
      select((i) => (i + step + products.length) % products.length),
  ] as const;
}
