"use client";
import { useState, type CSSProperties } from "react";
import { ChevronsLeftRight, MoveHorizontal } from "lucide-react";
import { documented } from "./data";

export function Portraits() {
  const [split, setSplit] = useState(50);
  const [left, right] = documented;
  return (
    <section
      className="portraits"
      aria-labelledby="pair-title"
      style={{ "--split": split + "%" } as CSSProperties}
    >
      <h2 className="sr-only" id="pair-title">
        Explore {left.name} and {right.name}
      </h2>
      <div className="portraitsArt" aria-hidden="true">
        {documented.map((p, i) => (
          <div key={p.slug} className="portrait">
            <img
              src={i ? "/images/scene/open.webp" : "/images/scene/closed.webp"}
              width={886}
              height={887}
              loading="lazy"
              alt=""
            />
          </div>
        ))}
      </div>
      <div className="portraitControl">
        <input
          type="range"
          aria-label="Adjust the view of Snooz and Visionz"
          min={24}
          max={76}
          value={split}
          onChange={(e) => setSplit(e.currentTarget.valueAsNumber)}
          aria-valuetext={
            split === 50
              ? "Equal view"
              : split > 50
                ? "More Snooz, " + split + " percent"
                : "More Visionz, " + (100 - split) + " percent"
          }
        />
        <span aria-hidden="true">
          <ChevronsLeftRight />
        </span>
      </div>
      <div className="pairNames">
        {documented.map((p, i) => {
          const expanded = i ? split < 39 : split > 61;
          return (
            <a
              href={"/products/" + p.slug + "/"}
              key={p.slug}
              className={expanded ? "isWide" : ""}
            >
              <strong>{p.name}</strong>
              <span>{p.goal}</span>
              <small>{p.ingredients.map((a) => a[0]).join(" · ")}</small>
            </a>
          );
        })}
      </div>
      <a className="btn compareAction" href="/compare/">
        Compare the strips <MoveHorizontal size={20} />
      </a>
      <small className="artCredit">Concept imagery</small>
    </section>
  );
}
