"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
import { products } from "./data";

type Selection = [number, React.Dispatch<React.SetStateAction<number>>];
const SelectionContext = createContext<Selection | null>(null);

// A visitor can enter the range from either side of the scroll story.
export function CollectionSelection({ children }: { children: ReactNode }) {
  const selection = useState(0);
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
