"use client";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { CSSProperties, KeyboardEvent } from "react";
import { products } from "./data";
import { finishes } from "./finishes";
import { FoilFinish } from "./objects";
import { StripArt } from "./strip-art";
import { useStrip, selectStrip } from "./strip-route";

const goals = [
  ["visionz", "Eye care", "Eye care"],
  ["snooz", "Sleep & relaxation", "Sleep"],
  ["sparkz", "Energy & focus", "Energy"],
  ["wingz", "Iron & vitamins", "Iron"],
  ["twelvz", "Vitamin B12", "B12"],
].map(([slug, goal, short]) => ({
  item: products.find((p) => p.slug === slug)!,
  goal,
  short,
}));

export function FormulaPicker() {
  const selected = useStrip() ?? goals[0].item;
  function move(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const total = goals.length;
    const dest: Record<string, number> = {
      ArrowDown: (i + 1) % total,
      ArrowRight: (i + 1) % total,
      ArrowUp: (i + total - 1) % total,
      ArrowLeft: (i + total - 1) % total,
      Home: 0,
      End: total - 1,
    };
    if (!(e.key in dest)) return;
    e.preventDefault();
    const n = dest[e.key];
    e.currentTarget.parentElement
      ?.querySelectorAll("button")
      [n].focus({ preventScroll: true });
    selectStrip(goals[n].item.slug, "formulas");
  }
  const { slug, name, description } = selected;
  const tone = finishes[slug];
  return (
    <>
      <div className="formulaHeading">
        <h2 id="formulaTitle">
          Find your <em>strip.</em>
        </h2>
        <a className="studioLink" href={"/compare/?left=" + slug}>
          Compare strips <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
      <div className="formulaPicker">
        <div className="formulaOptions" role="group" aria-label="Choose a goal">
          {goals.map(({ item, goal, short }, i) => (
            <button
              type="button"
              key={item.slug}
              aria-pressed={item === selected}
              aria-controls="formulaPreview"
              aria-label={goal + " · " + item.name}
              onClick={() => selectStrip(item.slug, "formulas")}
              onKeyDown={(e) => move(e, i)}
            >
              <span className="boxPortrait">
                <img
                  alt=""
                  width={388}
                  height={485}
                  loading="lazy"
                  src={"/images/thumbnails/" + item.slug + ".webp"}
                />
              </span>
              <span className="goalFull">{goal}</span>
              <span className="goalShort">{short}</span>
              <span className="goalProduct">{item.name}</span>
              <ArrowRight size={21} aria-hidden="true" />
            </button>
          ))}
        </div>
        <section
          id="formulaPreview"
          className="formulaPreview"
          aria-label="Selected strip"
          style={{ "--tint": tone.reflection } as CSSProperties}
        >
          <div className="stillLife">
            <a
              href={"/products/" + slug + "/"}
              tabIndex={-1}
              aria-label={"Explore " + name}
            >
              <span className="stillObjects" key={slug} aria-hidden="true">
                <img
                  className="stillCarton"
                  src={"/images/" + slug + ".webp"}
                  alt=""
                  loading="lazy"
                  width={448}
                  height={560}
                />
                <span className="stillUnit">
                  <img
                    src={"/images/sachets/" + slug + ".webp"}
                    width={540}
                    height={675}
                    alt=""
                    loading="lazy"
                  />
                  <FoilFinish slug={slug} />
                </span>
                <StripArt />
              </span>
            </a>
          </div>
          <div className="formulaCaption">
            <div aria-live="polite" aria-atomic="true">
              <h3>
                <a href={"/products/" + slug + "/"}>
                  {name} <ArrowUpRight aria-hidden="true" />
                </a>
              </h3>
              <p>{description}</p>
            </div>
            <a href={"/ingredients/?product=" + slug}>
              View ingredients <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </section>
      </div>
      <noscript>
        <div className="fallbackGoals">
          {goals.map(({ item, goal }) => (
            <a
              className="studioLink"
              key={item.slug}
              href={"/products/" + item.slug + "/"}
            >
              {goal} · {item.name} <ArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </div>
      </noscript>
    </>
  );
}
