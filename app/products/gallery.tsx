"use client";

import { useState } from "react";
import { ArrowUpRight, MoveHorizontal } from "lucide-react";
import { products } from "../data";
import { palette } from "../objects";
import { useArtworkChange } from "../art-transition";

const groups = ["All", "Blends", "Single nutrient"];

export function CollectionGallery() {
  const [group, choose] = useState(0);
  const changeArtwork = useArtworkChange();
  const shown = products.filter(
    (p) => group === 0 || p.ingredients.length > 1 === (group === 1),
  );
  return (
    <section className="panorama" id="products">
      <div className="panoramaHead">
        <h1>
          The <em>collection</em>
        </h1>
        <div
          className="panoramaFilter"
          role="group"
          aria-label="Filter collection"
        >
          {groups.map((name, i) => (
            <button
              key={name}
              aria-pressed={group === i}
              onClick={() => {
                changeArtwork(() => choose(i));
              }}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="panoramaScenes" data-count={shown.length}>
        {shown.map((p) => (
          <a
            key={p.slug}
            className="sceneLink"
            href={"/products/" + p.slug + "/"}
            style={palette(p)}
          >
            <span className="scenePack">
              <img
                src={"/images/thumbnails/" + p.slug + ".webp"}
                alt=""
                width={388}
                height={485}
                className="sceneBox"
                style={{ viewTransitionName: "sachet-" + p.slug }}
              />
              <img
                className="sceneUnit"
                src={"/images/sachets/" + p.slug + ".webp"}
                alt=""
                width={540}
                height={675}
              />
            </span>
            <span className="sceneName">
              <strong>{p.name}</strong>
              <span>{p.goal}</span>
              <small>
                {p.strips ? p.strips + " strips" : p.flavour + " flavour"}
              </small>
            </span>
            <ArrowUpRight aria-hidden="true" />
          </a>
        ))}
      </div>
      <div className="panoramaNote">
        <small role="status">
          {shown.length} {shown.length === 1 ? "formula" : "formulas"} · Final
          labels pending
        </small>
        <a className="compareShortcut" href="/experience/">
          Unwrap a strip <ArrowUpRight size={20} />
        </a>
        <a className="compareShortcut" href="/compare/">
          Compare strips <MoveHorizontal size={20} />
        </a>
      </div>
    </section>
  );
}
