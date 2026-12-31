import { products } from "../data";
import { Seal } from "../identity";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { FoilFinish } from "../objects";
import { CompanyRecord } from "./company-record";
import { Principles } from "./purpose";
import "./letter.css";

// Illustrated kitchen table and concept sachet.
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
            <span className="storyDraft">Our story</span>
            <h1>
              What leaves <em>with you?</em>
            </h1>
            <p>
              You finish your chai, pick up your keys and head out. How often
              does the bottle of vitamins on the kitchen shelf make it into your
              bag?
            </p>
            <p>
              At Icovin, we think about that moment. It’s why we put each
              supplement strip in its own sealed sachet.
            </p>
            <a href="#beginning" className="letterLink">
              Why one sachet <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>
          <KitchenTable />
        </div>
      </section>
      <section className="firstIdea wrap" id="beginning">
        <h2>
          One strip can <em>travel alone.</em>
        </h2>
        <div>
          <p>
            We want a supplement to fit into something you already carry. Slip a
            sachet into the pocket you use for your bus pass and leave the box
            at home.
          </p>
          <p>
            The next part matters just as much. An oral film dissolves on your
            tongue, so you don’t have to find a glass of water.
          </p>
          <p>
            And when you want to know what’s in that little strip, you should be
            able to read the names on the box and understand them.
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
            Look at Twelvz and Wingz side by side. Both boxes list vitamin B12.
            Twelvz names its form, methylcobalamin. Wingz lists B12 alongside
            iron, vitamin C and L-methylfolate.
          </p>
          <p>
            We’re an Indian nutrition company with five formulas. We want you to
            be able to tell them apart as easily as you can carry them.
          </p>
          <a
            className="letterLink"
            href="/compare/?left=twelvz&right=wingz#ingredients"
          >
            Compare Twelvz and Wingz{" "}
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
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
