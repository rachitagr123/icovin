"use client";
import { useState, useEffect, useRef, type CSSProperties } from "react";
import { products, steps, formatNote } from "./data";
import { Pack, count } from "./objects";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  Plus,
  Minus,
} from "lucide-react";
import { StripArt } from "./strip-art";
import { Seal } from "./identity";
import { useEdition } from "./selection";
import { useSwipe } from "./swipe";
// Follow the five falling trails from the canvas into the display.
export function Fan() {
  const [index, move] = useEdition();
  const item = products[index];
  const swipe = useSwipe(move);
  return (
    <div
      className="fan"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") e.preventDefault();
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
    >
      <div
        className="displayLight"
        aria-hidden="true"
        style={{ backgroundColor: item.stream }}
      />
      <div className="spread" {...swipe}>
        <div className="filaments" aria-hidden="true">
          {[-2, -1, 0, 1, 2].map((offset) => {
            const ink = products[(index + offset + 5) % 5].stream;
            return (
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                key={offset}
                style={{ color: ink, left: 50 + 19 * offset + "%" }}
              >
                <path
                  vectorEffect="non-scaling-stroke"
                  d={
                    offset === 0
                      ? "M50 0 C50 32 4 71 50 100"
                      : offset < 0
                        ? "M50 0 C76 54 10 44 50 100"
                        : "M50 0 C24 54 90 44 50 100"
                  }
                  fill="none"
                  stroke="currentColor"
                />
              </svg>
            );
          })}
        </div>
        {products.map((p, i) => {
          const distance = ((i - index + 7) % 5) - 2;
          return (
            <div
              key={p.slug}
              className={"edition slot" + Math.abs(distance)}
              style={
                {
                  "--slot": distance,
                  "--dist": Math.abs(distance),
                  zIndex: 5 - Math.abs(distance),
                } as CSSProperties
              }
            >
              <a
                className="sample"
                aria-label={distance ? "Select " + p.name : "Open " + p.name}
                href={"/products/" + p.slug + "/"}
                onClick={(e) => {
                  if (
                    distance &&
                    !e.ctrlKey &&
                    !e.metaKey &&
                    !e.shiftKey &&
                    !e.altKey
                  ) {
                    e.preventDefault();
                    move(distance);
                  }
                }}
              >
                <Pack p={p} />
              </a>
            </div>
          );
        })}
      </div>
      <div className="galleryNav">
        <button
          className="circle"
          aria-label="Previous in collection"
          onClick={() => move(-1)}
        >
          <ArrowLeft />
        </button>
        <div aria-live="polite" aria-atomic="true">
          <a className="current" href={"/products/" + item.slug + "/"}>
            <span key={index}>
              {item.name}
              <ArrowUpRight />
            </span>
            <small>{item.goal}</small>
          </a>
        </div>
        <button
          className="circle"
          aria-label="Next in collection"
          onClick={() => move(1)}
        >
          <ArrowRight />
        </button>
      </div>
      <div className="productIndex" aria-label="View a product" role="group">
        {products.map((p, i) => (
          <a
            key={p.slug}
            href={"/products/" + p.slug + "/"}
            aria-current={index === i ? "true" : undefined}
            style={{ "--tone": p.accent } as CSSProperties}
          >
            <Seal slug={p.slug} />
            <span>{p.name}</span>
            <small>{p.goal}</small>
          </a>
        ))}
      </div>
    </div>
  );
}
export function CompareSelection() {
  const [index] = useEdition();
  return (
    <a
      className="compareShortcut"
      href={"/compare/?left=" + products[index].slug}
    >
      Compare strips <span aria-hidden="true">↗</span>
    </a>
  );
}
export function Steps({ defer, slug }: { defer: boolean; slug?: string }) {
  const [index] = useEdition();
  const pack = slug ?? products[index].slug;
  const [showArt, setShowArt] = useState(!defer);
  const [step, choose] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    // The sticky guide can be several screens below the first image.
    // Decode its plates one chapter ahead, even on rapid scrolls.
    const prepare = () => setShowArt(true);
    const observer =
      defer && "IntersectionObserver" in window
        ? new IntersectionObserver(
            (records) => {
              if (records.some((r) => r.isIntersecting)) {
                prepare();
                observer?.disconnect();
              }
            },
            { rootMargin: "175% 0px" },
          )
        : null;
    if (observer) observer.observe(el);
    else prepare();
    const update = (e: Event) => choose((e as CustomEvent<number>).detail);
    el.addEventListener("stage", update);
    return () => {
      observer?.disconnect();
      el.removeEventListener("stage", update);
    };
  }, [defer]);
  return (
    <div ref={ref} className="ritualScreen" data-step={step}>
      <div className="macro">
        <div className="stepStage" aria-hidden="true">
          <StripArt />
          <div className="stepSachet">
            <img
              src={"/images/sachets/" + pack + ".webp"}
              alt=""
              width="540"
              height="675"
              loading="lazy"
            />
          </div>
        </div>
        <div className={"shot " + (step === 2 ? "view" : "")}>
          {showArt && (
            <img
              width={1050}
              height={1312}
              src="/images/step2.webp"
              alt=""
              loading={defer ? "eager" : "lazy"}
            />
          )}
        </div>
        <small>Concept render</small>
      </div>
      <div className="ritualWords">
        <h2>
          The <em>ritual</em>
        </h2>
        <ol>
          {steps.map(([title, desc], i) => (
            <li key={title} className={step === i ? "on" : ""}>
              <button
                data-stage={i}
                aria-expanded={step === i}
                aria-controls={"instruction" + i}
                onClick={() => choose(i)}
              >
                <span>{count(i)}</span>
                <em>{title}</em>
                {step === i ? <Minus /> : <Plus />}
              </button>
              <div id={"instruction" + i}>
                <p>{desc}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="fine">{formatNote}</p>
        <a className="toLabel" href="#label">
          <span>Label details</span>
          <ArrowDown size={16} />
        </a>
      </div>
    </div>
  );
}
