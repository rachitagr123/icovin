"use client";

import { useState } from "react";
import { ArrowUpRight, MoveHorizontal } from "lucide-react";
import { products } from "../data";
import { count, palette } from "../objects";
import { useArtworkChange } from "../art-transition";
import { Seal } from "../identity";

const groups = ["All", "With ingredients", "Design studies"];

export function CollectionGallery() {
  const [group, choose] = useState(0);
  const changeArtwork = useArtworkChange();
  const shown = products.filter(
    (p) => group === 0 || Boolean(p.ingredients.length) === (group === 1),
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
            <img
              className="sceneLight"
              alt=""
              src={"/images/scene/" + p.slug + ".webp"}
            />
            <span className="sceneNumber" aria-hidden="true">
              {count(products.indexOf(p))}
            </span>
            <span className="scenePack">
              <img
                src={"/images/thumbnails/" + p.slug + ".webp"}
                alt=""
                width={388}
                height={485}
                style={{ viewTransitionName: "pouch-" + p.slug }}
              />
            </span>
            <span className="sceneName">
              <Seal slug={p.slug} />
              <strong>{p.name}</strong>
              <span>{p.goal}</span>
              {!!p.ingredients.length && group === 1 && (
                <small>{p.ingredients.map((a) => a[0]).join(" · ")}</small>
              )}
            </span>
            <ArrowUpRight aria-hidden="true" />
          </a>
        ))}
      </div>
      <div className="panoramaNote">
        <small role="status">
          {shown.length} concept renders · Final labels pending
        </small>
        <a className="compareShortcut" href="/experience/">
          Unwrap a strip <ArrowUpRight size={20} />
        </a>
        <a className="compareShortcut" href="/compare/">
          Compare Snooz and Visionz <MoveHorizontal size={20} />
        </a>
      </div>
    </section>
  );
}
