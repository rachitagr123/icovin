"use client";
import { useEffect, useState } from "react";
import { ArrowUpRight, Link2, Check, ChevronDown } from "lucide-react";
import { products, ingredientKey, type Product } from "../data";
import { Seal } from "../identity";
import { palette } from "../objects";
import "../choice.css";
import { filterQuery } from "../filters";
import { useCollectionGroup } from "../collection-back";
import { Inspect } from "../inspect";
const views = ["Overview", "Ingredients", "Label status"];
const hashes = ["#overview", "#ingredients", "#status"];
const subsets = ["all", "both", "unique"] as const;
type Subset = (typeof subsets)[number];
function rows(p: Product, status: boolean) {
  if (status)
    return [
      [
        "Amounts shown",
        p.ingredients.filter(([, amount]) => amount).length +
          " of " +
          p.ingredients.length,
      ],
      ["Strip count", p.strips ? "Shown" : "Unconfirmed"],
      ["Flavour", p.flavour ? "Shown" : "Unconfirmed"],
    ];
  return [
    ["First listed", p.ingredients[0][0]],
    ["Per box", p.strips ? p.strips + " strips" : "Unconfirmed"],
    ["Flavour", p.flavour || "Unconfirmed"],
  ];
}
function nutrient(name: string) {
  return name === "Methylcobalamin" ? "Vitamin B12" : name;
}
function ingredientFor(p: Product, n: string) {
  return p.ingredients.find(([name]) => nutrient(name) === n);
}
function pairFrom(params: URLSearchParams) {
  const left =
    products.find((p) => p.slug === params.get("left")) ?? products[0];
  const defaults: Record<string, string> = {
    twelvz: "wingz",
    wingz: "twelvz",
    sparkz: "twelvz",
  };
  const right =
    products.find((p) => p.slug === params.get("right") && p !== left) ??
    products.find((p) => p.slug === defaults[left.slug]) ??
    products.find((p) => p !== left)!;
  return [left, right];
}
export function Comparison() {
  const filter = filterQuery(useCollectionGroup());
  const [copy, setCopy] = useState<"ready" | "done" | "manual">("ready");
  const [view, change] = useState(0);
  const [pair, setPair] = useState(products.slice(0, 2));
  const [subset, setSubset] = useState<Subset>("all");
  useEffect(() => {
    function restore() {
      const params = new URLSearchParams(location.search);
      const next = pairFrom(params);
      const mode = Math.max(0, hashes.indexOf(location.hash));
      const hasOverlap = next[0].ingredients.some(([name]) =>
        ingredientFor(next[1], nutrient(name)),
      );
      setPair(next);
      change(mode);
      setSubset(
        mode === 1 && hasOverlap
          ? subsets.find((s) => s === params.get("show")) || "all"
          : "all",
      );
    }
    restore();
    window.addEventListener("hashchange", restore);
    window.addEventListener("popstate", restore);
    return () => {
      window.removeEventListener("hashchange", restore);
      window.removeEventListener("popstate", restore);
    };
  }, []);
  function update(next: Product[], mode: number, show: Subset = "all") {
    const url = new URL(location.href);
    url.searchParams.set("left", next[0].slug);
    url.searchParams.set("right", next[1].slug);
    if (show === "all") url.searchParams.delete("show");
    else url.searchParams.set("show", show);
    url.hash = hashes[mode];
    history.replaceState(history.state, "", url);
    window.dispatchEvent(new Event("stripchange"));
    setPair(next);
    change(mode);
    setSubset(show);
  }
  useEffect(() => {
    setCopy("ready");
  }, [pair, view, subset]);
  const all = Array.from(
    new Set(pair.flatMap((p) => p.ingredients.map(([name]) => nutrient(name)))),
  );
  const common = all.filter((n) => pair.every((p) => ingredientFor(p, n)));
  const unique = all.filter((n) => !common.includes(n));
  const visible = { all: [...common, ...unique], both: common, unique }[subset];
  async function share() {
    try {
      await navigator.clipboard.writeText(location.href);
      setCopy("done");
    } catch {
      setCopy("manual");
    }
  }
  return (
    <>
      <header className="compareHeading">
        <h1>
          Compare <em>strips.</em>
        </h1>
        <div
          className="compareModes"
          role="group"
          aria-label="Comparison details"
        >
          {views.map((v, i) => (
            <button
              id={hashes[i].slice(1)}
              key={v}
              aria-pressed={i === view}
              onClick={() => {
                if (i !== view) update(pair, i);
              }}
            >
              {v}
            </button>
          ))}
        </div>
      </header>
      <div className="pairPicker">
        {pair.map((chosen, i) => (
          <div key={i} style={palette(chosen)} className="stripSelector">
            <Seal slug={chosen.slug} />
            <select
              aria-label={i === 0 ? "First strip" : "Second strip"}
              value={chosen.slug}
              onChange={(event) => {
                const next = [...pair];
                next[i] = products.find((p) => p.slug === event.target.value)!;
                update(next, view);
              }}
            >
              {products.map((p) => (
                <option
                  key={p.slug}
                  value={p.slug}
                  disabled={p === pair[1 - i]}
                >
                  {p.name}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden="true" size={18} />
          </div>
        ))}
      </div>
      <div className={view === 1 ? "duet withMatrix" : "duet"}>
        {pair.map((p) => (
          <article className="compareItem" key={p.slug} style={palette(p)}>
            <a
              className="compareArt"
              href={"/products/" + p.slug + "/" + filter}
              aria-label={"View " + p.name}
              style={
                {
                  "--scene": `url(/images/scene/${p.slug}.webp)`,
                } as React.CSSProperties
              }
            >
              <img
                alt=""
                width="640"
                height="800"
                src={"/images/" + p.slug + ".webp"}
              />
            </a>
            <div className="compareWords">
              <h2>
                <a href={"/products/" + p.slug + "/" + filter}>
                  {p.name}
                  <ArrowUpRight />
                </a>
              </h2>
              <p>{p.goal}</p>
              {view !== 1 && (
                <dl key={view}>
                  {rows(p, view === 2).map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <noscript>
                <p className="staticCompare">
                  Box amounts · Serving size unconfirmed
                </p>
                <dl>
                  {p.ingredients.map(([name, amount]) => (
                    <div key={name}>
                      <dt>{name}</dt>
                      <dd>{amount}</dd>
                    </div>
                  ))}
                </dl>
              </noscript>
              <Inspect p={p} />
            </div>
          </article>
        ))}
        {view === 2 && (
          <p className="commonLabel">
            Both box fronts give partial information. Serving sizes, warnings
            and FSSAI licence details await confirmation.
          </p>
        )}
        {view === 1 && (
          <div className="ingredientMatrix">
            <div className="matrixHeading">
              <p role="status">
                {common.length ? (
                  <span className="bothList">
                    {subset === "unique"
                      ? unique.length +
                        " ingredients appear on only one of these boxes."
                      : "Both boxes list " + common.join(" and ") + "."}
                  </span>
                ) : (
                  "No ingredients in common on these box fronts."
                )}
              </p>
              {common.length > 0 && (
                <div role="group" aria-label="Filter ingredients">
                  {subsets.map((s, i) => (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={s === subset}
                      onClick={() => update(pair, view, s)}
                    >
                      {["All", "In both", "In one only"][i]}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <table>
              <caption className="sr-only">
                Ingredients listed on the box fronts
              </caption>
              <thead>
                <tr>
                  <th scope="col">Ingredient</th>
                  {pair.map((p) => (
                    <th scope="col" key={p.slug}>
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visible.map((n) => (
                  <tr
                    key={n}
                    className={common.includes(n) ? "sharedNutrient" : ""}
                  >
                    <th scope="row">{n}</th>
                    {pair.map((p) => {
                      const entry = ingredientFor(p, n);
                      return (
                        <td key={p.slug}>
                          {entry ? (
                            <a
                              className="ingredientLink"
                              aria-label={[
                                entry[0],
                                entry[1] || "Listed",
                                p.name,
                              ].join(" · ")}
                              href={
                                "/products/" +
                                p.slug +
                                "/" +
                                (filter ? filter + "&" : "?") +
                                "ingredient=" +
                                ingredientKey(entry[0]) +
                                "#inside"
                              }
                            >
                              {entry[0] !== n && <small>{entry[0]}</small>}
                              {entry[1] || "Listed"}
                            </a>
                          ) : (
                            <span aria-label="Not shown on the box front">
                              —
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              “Listed” means the amount is unspecified. A dash means it doesn’t
              appear on the box front.
            </p>
          </div>
        )}
      </div>
      <div className="compareNote" role="status">
        <p>
          {
            [
              "One strip per sachet. Choose Ingredients to compare the amounts shown on the boxes.",
              "Amounts come from the box fronts. Serving size and daily reference values are unconfirmed.",
              "Open a label to see the available details.",
            ][view]
          }
        </p>
      </div>
      {pair.some((p) => p.slug === "twelvz") && (
        <div className="otherB12">
          Also lists B12 ·{" "}
          {["wingz", "sparkz"]
            .filter((slug) => !pair.some((p) => p.slug === slug))
            .map((slug) => (
              <a
                key={slug}
                href={
                  "/compare/?left=twelvz&right=" +
                  slug +
                  filter.replace("?", "&") +
                  "#ingredients"
                }
              >
                Compare with {products.find((p) => p.slug === slug)?.name}
              </a>
            ))}
        </div>
      )}
      <div className="compareLinks">
        {pair.map((p) => (
          <a
            key={p.slug}
            href={"/products/" + p.slug + "/" + filter + "#label"}
          >
            {p.name} label <ArrowUpRight size={16} />
          </a>
        ))}
      </div>
      <div className="sharePair">
        <button className="shareLink" type="button" onClick={share}>
          {copy === "done" ? (
            <Check size={17} aria-hidden="true" />
          ) : (
            <Link2 size={17} aria-hidden="true" />
          )}
          <span role="status">
            {copy === "done" ? "Link copied" : "Copy comparison link"}
          </span>
        </button>
        {copy === "manual" && (
          <input
            aria-label="Comparison link"
            value={location.href}
            readOnly
            autoFocus
            onFocus={(e) => e.target.select()}
          />
        )}
      </div>
    </>
  );
}
