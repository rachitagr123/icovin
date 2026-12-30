"use client";
import { useState } from "react";
import { ArrowUpRight, ChevronDown, MoveHorizontal } from "lucide-react";
import { products } from "../data";
import { palette, FoilFinish } from "../objects";
import { useEdition } from "../selection";

export function PairStudy() {
  const [index] = useEdition();
  const [chosen, setChosen] = useState<number[]>([]);
  const left = chosen[0] ?? index;
  const right = chosen[1] ?? (left + 1) % products.length;
  const pair = [left, right];
  return (
    <section className="pairStudy" aria-labelledby="pair-title">
      <h2 id="pair-title">
        Side by <em>side.</em>
      </h2>
      <div className="pairStage">
        {pair.map((which, i) => {
          const p = products[which];
          const url = "/products/" + p.slug + "/";
          return (
            <div key={i} className="pairSide" style={palette(p)}>
              <div className="pairMotion">
                <a
                  className="pairPack"
                  key={p.slug}
                  href={url}
                  aria-label={"View " + p.name}
                >
                  <img
                    width={540}
                    height={675}
                    loading="lazy"
                    alt=""
                    src={"/images/sachets/" + p.slug + ".webp"}
                  />
                  <FoilFinish slug={p.slug} />
                </a>
              </div>
              <div className="pairText">
                <label className="pairChoice">
                  <span aria-hidden="true">{p.name}</span>
                  <ChevronDown size={20} aria-hidden="true" />
                  <select
                    value={which}
                    aria-label={i ? "Right strip" : "Left strip"}
                    onChange={(event) => {
                      const next = [...pair];
                      next[i] = Number(event.target.value);
                      setChosen(next);
                    }}
                  >
                    {products.map((product, k) => (
                      <option
                        key={product.slug}
                        value={k}
                        disabled={pair[1 - i] === k}
                      >
                        {product.name}
                      </option>
                    ))}
                  </select>
                </label>
                <div aria-live="polite" aria-atomic="true">
                  <p>{p.goal}</p>
                  <a href={url + "#inside"} className="pairFacts">
                    Ingredients <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <a
        className="btn"
        href={
          "/compare/?left=" +
          products[left].slug +
          "&right=" +
          products[right].slug +
          "#ingredients"
        }
      >
        Compare ingredients <MoveHorizontal size={18} aria-hidden="true" />
      </a>
    </section>
  );
}
