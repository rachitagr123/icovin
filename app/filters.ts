import type { Product } from "./data";
export const groups = ["All", "Blends", "Single nutrient"];
export const goals = [
  ["sleep", "Sleep", "snooz"],
  ["eyes", "Eye care", "visionz"],
  ["energy", "Energy & focus", "sparkz"],
  ["iron", "Iron & vitamins", "wingz"],
  ["b12", "Vitamin B12", "twelvz"],
] as const;
export function matchesGroup(p: Product, group: number) {
  if (group < groups.length)
    return group === 0 || p.ingredients.length > 1 === (group === 1);
  return goals[group - groups.length]?.[2] === p.slug;
}

const keys = ["all", "blends", "single", ...goals.map((g) => g[0])];
export const groupKey = (n: number) => keys[n] || "all";
export const groupFrom = (query: string) =>
  Math.max(0, keys.indexOf(new URLSearchParams(query).get("filter") || "all"));
export const collectionUrl = (n: number) =>
  n ? "/products/?filter=" + groupKey(n) : "/products/";

export function filterQuery(group: number) {
  return group ? "?filter=" + groupKey(group) : "";
}

export function compareUrl(group: number, slug?: string) {
  const params = new URLSearchParams();
  if (slug) params.set("left", slug);
  if (group) params.set("filter", groupKey(group));
  return "/compare/" + (params.toString() ? "?" + params.toString() : "");
}
