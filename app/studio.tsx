"use client";
import { StripArt } from "./strip-art";
import { FoilFinish } from "./objects";
import { finishes } from "./finishes";

import { useStrip, selectStrip } from "./strip-route";
import { useState, type CSSProperties } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  Play,
  Plus,
} from "lucide-react";
import { ingredientKey, products, type Product } from "./data";
import { briefs } from "./briefs";
import { useSwipe } from "./swipe";

const lineup = ["visionz", "snooz", "sparkz", "twelvz", "wingz"].map((slug) =>
  products.find((p) => p.slug === slug)!,
);
// The opening flaps fold on the back and side edges of the carton. The
// sachet sits halfway between the front and back and clears the rim first.
function Carton({ p }: { p: Product }) {
  return (
    <span
      className="cartonTilt"
      style={{ "--board": finishes[p.slug].board } as CSSProperties}
    >
      <span className="cartonBack" />
      <span className="lidHinge" />
      <span className="foilOut">
        <img
          src={"/images/sachets/" + p.slug + ".webp"}
          alt=""
          width="540"
          height="675"
          draggable={false}
          loading="lazy"
        />
        <FoilFinish slug={p.slug} />
      </span>
      <span className="cartonWall wallLeft" />
      <span className="cartonWall wallRight" />
      <span className="cartonFace">
        <img
          src={"/images/" + p.slug + ".webp"}
          alt={p.name + " box"}
          width="448"
          height="560"
          fetchPriority={p.slug === "visionz" ? "high" : "auto"}
          draggable={false}
        />
      </span>
    </span>
  );
}

export function Studio() {
  const current = useStrip() ?? lineup[0];
  const center = lineup.indexOf(current);
  function turn(delta: number) {
    selectStrip(lineup[(center + delta + lineup.length) % lineup.length].slug);
  }
  const swipe = useSwipe(turn);
  const active = lineup[center];
  return (
    <div className="companyReel">
      <div className="companyStage">
        <section className="companyHero" aria-labelledby="companyTitle">
          <div className="companyLead">
            <h1 id="companyTitle">
              Nutrition <em>in a strip.</em>
            </h1>
            <p>
              We make supplement strips that dissolve on your tongue, without
              water.
            </p>
          </div>
          <div
            className="showcase"
            role="group"
            aria-label="Icovin supplement strips"
            aria-roledescription="carousel"
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                e.preventDefault();
                turn(e.key === "ArrowLeft" ? -1 : 1);
                const group = e.currentTarget;
                if ((e.target as HTMLElement).closest(".boxPosition"))
                  requestAnimationFrame(() =>
                    group
                      .querySelector<HTMLElement>('.boxPosition[data-slot="0"]')
                      ?.focus({ preventScroll: true }),
                  );
              }
            }}
          >
            <div
              className="stageLight"
              style={{ color: finishes[active.slug].reflection }}
              aria-hidden="true"
            >
              <span className="studioPlinth" />
            </div>
            <div className="turntable" {...swipe}>
              <div className="boxOrigin">
                <div className="dolly">
                  {lineup.map((p, i) => {
                    const slot = ((i - center + 7) % 5) - 2;
                    return (
                      <a
                        className="boxPosition"
                        key={p.slug}
                        data-slot={slot}
                        style={
                          {
                            "--pack-transition": "sachet-" + p.slug,
                          } as CSSProperties
                        }
                        href={"/products/" + p.slug + "/"}
                        aria-label={
                          (slot ? "Select " : "Explore ") +
                          p.name +
                          " · " +
                          p.goal
                        }
                        aria-current={slot === 0 ? "true" : undefined}
                        tabIndex={slot === 0 ? 0 : -1}
                        onClick={(e) => {
                          if (slot && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
                            e.preventDefault();
                            turn(slot);
                          }
                        }}
                      >
                        <span className="boxFlight">
                          <span className="boxShadow" />
                          <span className="boxEntrance">
                            <Carton p={p} />
                          </span>
                        </span>
                        {slot === 0 && (
                          <span className="sampleStill" aria-hidden="true">
                            <span className="sampleTable">
                              <StripArt />
                              <span className="openFoil">
                                <img
                                  src={"/images/sachets/" + p.slug + ".webp"}
                                  width="540"
                                  height="675"
                                  alt=""
                                  draggable={false}
                                />
                                <FoilFinish slug={p.slug} />
                              </span>
                            </span>
                          </span>
                        )}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="shotControls">
              <button
                aria-label="Previous box"
                title={
                  lineup[(center + lineup.length - 1) % lineup.length].name
                }
                onClick={() => turn(-1)}
              >
                <ArrowLeft size={22} />
              </button>
              <span className="sr-only" aria-live="polite" aria-atomic="true">
                {active.name}, {active.goal}. {center + 1} of 5
              </span>
              <button
                aria-label="Next box"
                title={lineup[(center + 1) % lineup.length].name}
                onClick={() => turn(1)}
              >
                <ArrowRight size={22} />
              </button>
            </div>
          </div>
          <div className="stripActions">
            <a className="btn" href="/products/">
              View collection <ArrowUpRight size={19} aria-hidden="true" />
            </a>
            <a className="openOne" href={"/experience/?product=" + active.slug}>
              <span>
                <Play size={14} fill="currentColor" aria-hidden="true" />
              </span>
              Watch {active.name} open
            </a>
          </div>
          <a className="purposeLink" href="#purpose">
            <ArrowDown size={18} aria-hidden="true" />
            Scroll to open
          </a>
          <a className="currentBox" href={"/products/" + active.slug + "/"}>
            <span key={active.slug}>
              {active.name} <em>{active.goal}</em>
            </span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </section>
        <Story p={active} />
      </div>
    </div>
  );
}

function Sachets({ p }: { p: Product }) {
  return (
    <div className="cartonTarget" aria-hidden="true">
      <Carton p={p} />
    </div>
  );
}
const ingredientHref = (slug: string, name: string) =>
  "/products/" + slug + "/?ingredient=" + ingredientKey(name) + "#inside";

function Opening({ p }: { p: Product }) {
  return (
    <div className="sachetStudy" aria-hidden="true">
      <div className="emergingFilm" data-layers={p.ingredients.length}>
        <div className="filmStandIn">
          <StripArt />
        </div>
        <canvas width="480" height="480" />
      </div>
      <div className="splitFoil">
        <img
          className="cutBody"
          src={"/images/sachets/" + p.slug + ".webp"}
          loading="lazy"
          alt=""
          width="540"
          height="675"
        />
        <img
          className="cutSeal"
          src={"/images/sachets/" + p.slug + ".webp"}
          loading="lazy"
          alt=""
          width="540"
          height="675"
        />
      </div>
    </div>
  );
}

function Inside({
  p,
  note,
  setNote,
}: {
  p: Product;
  note: string;
  setNote: (value: string) => void;
}) {
  return (
    <div className="labelStudy">
      <img
        src={"/images/" + p.slug + ".webp"}
        loading="lazy"
        width="800"
        height="1000"
        alt={p.name + " box"}
      />
      <div className="packNotes">
        {p.ingredients.map(([name, amount]) => (
          <a
            key={name}
            href={ingredientHref(p.slug, name)}
            aria-expanded={note === name}
            aria-controls="chapterBrief"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              setNote(note === name ? "" : name);
            }}
          >
            <span>
              {name} <em>{amount}</em>
            </span>
            <Plus size={18} aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  );
}

const chapters = [
  {
    id: "purpose",
    name: "Our purpose",
    title: ["One strip", "per sachet."],
    copy: "We started Icovin in India to make daily nutrition easier to carry. Each strip is sealed separately, so you can take one along and leave the box at home.",
    href: "/about/",
    link: "Our story",
    Art: Sachets,
  },
  {
    id: "format",
    name: "How to use",
    title: ["Let it", "dissolve."],
    copy: "Open the sachet with dry hands. Lift out the strip and place it on your tongue. It dissolves without water.",
    href: "/how-strips-work/",
    link: "See the steps",
    Art: Opening,
  },
  {
    id: "ambition",
    name: "Our approach",
    title: ["Know what’s", "inside."],
    copy: "We want every ingredient on the box to make sense. Select a name for a plain-language guide to what’s in this strip.",
    href: "/compare/#ingredients",
    link: "Compare ingredients",
    Art: Inside,
  },
] as const;

function Story({ p }: { p: Product }) {
  const [selection, select] = useState({ slug: p.slug, name: "" });
  const note = selection.slug === p.slug ? selection.name : "";
  return (
    <>
      {chapters.map(({ id, name, title, copy, href, link, Art }) => (
        <section
          id={id}
          className="dayChapter"
          key={id}
          tabIndex={-1}
          aria-labelledby={id + "Title"}
        >
          <div className="dayFrame">
            <Art
              p={p}
              note={note}
              setNote={(name: string) => select({ slug: p.slug, name })}
            />
          </div>
          <div className="dayReason">
            <h2 id={id + "Title"}>
              <span>{title[0]}</span> <em>{title[1]}</em>
            </h2>
            {id === "ambition" ? (
              <p id="chapterBrief" aria-live="polite" aria-atomic="true">
                {note ? briefs[note] : copy}
              </p>
            ) : (
              <p>{copy}</p>
            )}
            <a
              className="studioLink"
              href={
                id === "ambition"
                  ? "/compare/?left=" + p.slug + "#ingredients"
                  : id === "format"
                    ? href + "?product=" + p.slug
                    : href
              }
            >
              {link} <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </section>
      ))}
      <a className="chapterProduct" href={"/products/" + p.slug + "/"}>
        View {p.name} <ArrowUpRight size={16} aria-hidden="true" />
      </a>
      <nav className="dayPager" aria-label="About Icovin">
        {chapters.map(({ id, name }, i) => (
          <a key={id} href={"#" + id}>
            <em>0{i + 1}</em> {name}
          </a>
        ))}
      </nav>
    </>
  );
}
