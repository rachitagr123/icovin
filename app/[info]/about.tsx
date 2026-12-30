import { products } from "../data";
import { Seal } from "../identity";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { FoilFinish } from "../objects";
import { CompanyRecord } from "./company-record";
import { Principles } from "./purpose";
import "./letter.css";

// Illustrated scene for the draft origin story, not an archival photograph.
function KitchenTable() {
  return (
    <div className="tableScene" aria-hidden="true">
      <div className="fieldBook">
        <div className="bookLeaf" />
        <div className="scribble">
          What if it fit
          <br />
          in a wallet?
          <svg
            viewBox="0 0 210 116"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2"
          >
            <path d="M5 14Q63 3 152 10M40 16Q102 7 162 15" />
            <path d="M70 29C50 61 52 91 90 85C110 82 89 56 84 79S103 112 136 97L124 94M136 97L129 109" />
          </svg>
        </div>
        <div className="trialStrip" />
        <div className="inkPen" />
      </div>
      <div className="chai">
        <span className="cupHandle" />
        <div className="tea">
          {Array.from({ length: 26 }, (_, i) => (
            <i
              key={i}
              style={{
                rotate: i * 5 + 74 + "deg",
                width: 1 + ((i * 7) % 5) + "%",
              }}
            />
          ))}
        </div>
      </div>
      <div className="deskPack">
        <img
          src="/images/sachets/visionz.webp"
          width={540}
          height={675}
          alt=""
        />
        <FoilFinish slug="visionz" />
      </div>
    </div>
  );
}

export function About() {
  return (
    <article className="aboutPage">
      <section className="brandStory">
        <div className="wrap">
          <div className="narrativeWords">
            <span className="storyDraft">Our story · Fictional draft</span>
            <h1>
              It started <em>over chai.</em>
            </h1>
            <p>
              One Sunday, two cousins sat at the kitchen table comparing the
              reminders on their phones. Both had one for vitamins. Both had
              silenced it that morning.
            </p>
            <p>
              “Mine went off on the bus,” one of us said. “What was I supposed
              to do? The bottle was here.”
            </p>
            <a href="#beginning" className="letterLink">
              How Icovin began <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>
          <KitchenTable />
        </div>
      </section>
      <section className="firstIdea wrap" id="beginning">
        <h2>
          Our first prototype was <em>a scrap of paper.</em>
        </h2>
        <div>
          <p>
            We tore a corner off the shopping list, folded it once and slipped
            it behind a bus pass. For the next week, we took that little
            rectangle everywhere.
          </p>
          <p>
            It made it to the office, to a wedding and, almost, through the
            wash. By Saturday we had our first design rule. A supplement should
            fit in something you already carry.
          </p>
          <p>
            That’s how we came to oral films. A strip could fit inside its own
            sealed sachet and dissolve on the tongue, even on a bus with no
            water to hand.
          </p>
          <a className="letterLink" href="#designs">
            See how the idea took shape{" "}
            <ArrowDown size={18} aria-hidden="true" />
          </a>
        </div>
      </section>
      <Principles />
      <section className="wrap storyRange" aria-labelledby="storyRangeTitle">
        <div>
          <h2 id="storyRangeTitle">
            One idea, <em>five strips.</em>
          </h2>
          <p>
            Back at that table, the questions got more specific. Could we put
            vitamin B12 in a strip? What would it take to make one with iron?
          </p>
          <p>
            Today, Icovin is an Indian nutrition company with five formulas.
            Each one still has to pass that first test. Can you take it with you
            as easily as a bus pass?
          </p>
        </div>
        <nav aria-label="Explore our five formulas">
          {products.map((p) => (
            <a key={p.slug} href={"/products/" + p.slug + "/"}>
              <Seal slug={p.slug} />
              <span>{p.goal}</span>
              <em>{p.name}</em>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          ))}
        </nav>
      </section>
      <CompanyRecord />
    </article>
  );
}
