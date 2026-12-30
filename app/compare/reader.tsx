"use client";
import { useEffect, useState } from "react";
import { ArrowUpRight, Link2, Check } from "lucide-react";
import { products, ingredientKey, label, pending, type Product } from "../data";
import { palette } from "../objects";
import { Inspect } from "../inspect";
const views = ["Overview", "Ingredients", "Label status"];
function rows(p: Product, view: number) {
  if (view === 2)
    return [
      ["Ingredients", "Partial list"],
      ["Serving size", "Pending"],
      ["Warnings", "Pending"],
      ["FSSAI licence", "Pending"],
    ];
  const facts = label(p);
  return [
    ["Format", "Oral strip"],
    ...facts
      .filter(([key]) => key === "Box" || key === "Flavour")
      .map(([k, v]) => [k, v === pending ? "Pending" : v]),
  ];
}
export function Comparison() {
  const [copy, setCopy] = useState<"ready" | "done" | "manual">("ready");
  const [view, change] = useState(0);
  const [pair, setPair] = useState(products.slice(0, 2));
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const left =
      products.find((p) => p.slug === params.get("left")) ?? products[0];
    const right =
      products.find((p) => p.slug === params.get("right") && p !== left) ??
      products.find((p) => p !== left)!;
    setPair([left, right]);
    const viewHash = () =>
      change(
        location.hash === "#ingredients"
          ? 1
          : location.hash === "#status"
            ? 2
            : 0,
      );
    viewHash();
    window.addEventListener("hashchange", viewHash);
    return () => window.removeEventListener("hashchange", viewHash);
  }, []);
  useEffect(() => {
    setCopy("ready");
  }, [pair, view]);
  const nutrient = (name: string) =>
    name === "Methylcobalamin" ? "Vitamin B12" : name;
  const ingredientFor = (p: Product, n: string) =>
    p.ingredients.find(([name]) => nutrient(name) === n);
  const all = Array.from(
    new Set(pair.flatMap((p) => p.ingredients.map(([name]) => nutrient(name)))),
  );
  const common = all.filter((n) => pair.every((p) => ingredientFor(p, n)));
  const order = [...common, ...all.filter((n) => !common.includes(n))];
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
      <div
        className="compareModes"
        role="group"
        aria-label="Comparison details"
      >
        {views.map((v, i) => (
          <button
            id={["overview", "ingredients", "status"][i]}
            key={v}
            aria-pressed={i === view}
            onClick={() => {
              change(i);
              history.replaceState(
                history.state,
                "",
                location.pathname +
                  location.search +
                  ["#overview", "#ingredients", "#status"][i],
              );
            }}
          >
            {v}
          </button>
        ))}
      </div>
      <div className="pairPicker">
        {pair.map((chosen, i) => (
          <select
            key={i}
            aria-label={i === 0 ? "First strip" : "Second strip"}
            value={chosen.slug}
            onChange={(event) => {
              const next = [...pair];
              next[i] = products.find((p) => p.slug === event.target.value)!;
              setPair(next);
              const url = new URL(location.href);
              url.searchParams.set("left", next[0].slug);
              url.searchParams.set("right", next[1].slug);
              history.replaceState(history.state, "", url);
            }}
          >
            {products.map((p) => (
              <option key={p.slug} value={p.slug} disabled={p === pair[1 - i]}>
                {p.name}
              </option>
            ))}
          </select>
        ))}
      </div>
      <div className={view === 1 ? "duet withMatrix" : "duet"}>
        {pair.map((p) => (
          <article className="compareItem" key={p.slug} style={palette(p)}>
            <a
              className="compareArt"
              href={"/products/" + p.slug + "/"}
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
                <a href={"/products/" + p.slug + "/"}>
                  {p.name}
                  <ArrowUpRight />
                </a>
              </h2>
              <p>{p.goal}</p>
              {view !== 1 && (
                <dl key={view}>
                  {rows(p, view).map(([k, v]) => (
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
        {view === 1 && (
          <div className="ingredientMatrix">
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
                {order.map((n) => (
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
                                "/?ingredient=" +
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
              “Listed” means the amount is unspecified. A dash means the
              ingredient is absent from the front panel.
            </p>
          </div>
        )}
      </div>
      <div className="compareNote" role="status">
        {view === 1 && common.length > 0 && (
          <p className="bothList">Both boxes list {common.join(" and ")}.</p>
        )}
        <p>
          {
            [
              "Each sachet holds one strip. Compare ingredients to see the amounts listed on each box.",
              "Amounts come from the box fronts. Serving size and daily reference values are unconfirmed.",
              "Full labels are pending. Open each product for the complete list of missing information.",
            ][view]
          }
        </p>
      </div>
      <div className="compareLinks">
        {pair.map((p) => (
          <a key={p.slug} href={"/products/" + p.slug + "/#label"}>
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
