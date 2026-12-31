"use client";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import { formatNote, ingredientKey, products, steps } from "./data";
import { selectStrip, useStrip } from "./strip-route";
import { useEdition } from "./selection";

function showStep(i: number) {
  const section = document.getElementById("how");
  const screen = section?.querySelector<HTMLElement>(".ritualScreen");
  if (!section || !screen) return;
  const step = screen.querySelector<HTMLButtonElement>(
    '[data-stage="' + i + '"]',
  );
  const distance = Math.max(0, section.offsetHeight - screen.offsetHeight);
  const top =
    scrollY +
    section.getBoundingClientRect().top +
    distance * [0.04, 0.5, 0.94][i];
  screen.dispatchEvent(new CustomEvent("stage", { detail: i }));
  step?.focus({ preventScroll: true });
  window.scrollTo({
    top,
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
}
export function QuickGuide() {
  const pack = useStrip();
  const query = pack ? "?product=" + pack.slug : "";
  return (
    <div className="narrativeWords">
      <h1>
        How it <em>works.</em>
      </h1>
      <ol className="instantSteps">
        {steps.map(([label, desc], i) => (
          <li key={label}>
            <button
              onClick={() => showStep(i)}
              aria-controls={"instruction" + i}
            >
              <em>0{i + 1}</em>
              <span>{desc}</span>
              <ArrowDown size={17} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ol>
      <p className="usageNote">{formatNote}</p>
      <div className="guideRoutes">
        <a className="btn" href={"/experience/" + query}>
          Watch {pack?.name ?? "a strip"} open <ArrowUpRight size={16} />
        </a>
        <a href={"/science/" + query}>
          Inside the strip <ArrowUpRight size={16} />
        </a>
        {pack && (
          <a href={"/products/" + pack.slug + "/#label"}>
            {pack.name} label <ArrowUpRight size={16} />
          </a>
        )}
      </div>
    </div>
  );
}

export function GuideLink() {
  const pack = useStrip();
  return (
    <a href={pack ? "/ingredients/?product=" + pack.slug : "/ingredients/"}>
      Explore the ingredient guide <ArrowUpRight aria-hidden="true" size={19} />
    </a>
  );
}

export function FilmExit() {
  const [index] = useEdition();
  const p = products[index];
  return (
    <div className="filmExit">
      <a href="#content">
        <RotateCcw size={16} /> Replay
      </a>
      <a href={"/science/?product=" + p.slug}>
        Inside the strip <ArrowUpRight size={16} />
      </a>
      <a href={"/products/" + p.slug + "/#inside"}>
        {p.name} ingredients <ArrowUpRight size={16} />
      </a>
    </div>
  );
}

export function PackBridge() {
  const p = useStrip() ?? products[1];
  const n = products.indexOf(p);
  const shift = (by: number) =>
    selectStrip(
      products[(n + by + products.length) % products.length].slug,
      "pack",
    );
  return (
    <section className="packBridge wrap" id="pack">
      <div className="bridgeArt">
        <button onClick={() => shift(-1)} aria-label="Previous formula">
          <ArrowLeft size={21} />
        </button>
        <img
          width={388}
          height={485}
          src={"/images/thumbnails/" + p.slug + ".webp"}
          alt={p.name + " box front"}
        />
        <button onClick={() => shift(1)} aria-label="Next formula">
          <ArrowRight size={21} />
        </button>
      </div>
      <div>
        <p className="sciCaption">From the box front</p>
        <h2 aria-live="polite" aria-atomic="true">
          What’s in <em>{p.name}?</em>
        </h2>
        <p>Choose an ingredient to read about it.</p>
        <div className="bridgeList">
          {p.ingredients.map(([name, amount]) => (
            <a
              key={name}
              href={
                "/products/" +
                p.slug +
                "/?ingredient=" +
                ingredientKey(name) +
                "#inside"
              }
            >
              <span>{name === "Iron" ? "AB-Fortis® iron" : name}</span>
              <span>{amount}</span>
              <ArrowUpRight size={18} />
            </a>
          ))}
        </div>
        <small>
          {p.ingredients.every(([, amount]) => amount)
            ? "Amounts come from the box front. They don’t measure absorption."
            : "The " + p.name + " box front lists ingredients without amounts."}
        </small>
        <div className="bridgeLinks">
          <a className="btn" href={"/products/" + p.slug + "/#label"}>
            View {p.name} label <ArrowUpRight size={17} />
          </a>
          <a href={"/how-strips-work/?product=" + p.slug}>
            How to use a strip <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
