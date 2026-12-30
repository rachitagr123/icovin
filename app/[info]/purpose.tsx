"use client";

import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { StripArt } from "../strip-art";
import { Inspect } from "../inspect";
import { products } from "../data";

const values = [
  [
    "Carry one sachet",
    "We seal each strip separately. A box of Twelvz holds ten sachets, so you can leave the box at home and carry a single strip.",
  ],
  [
    "Skip the glass of water",
    "The film rests on your tongue and dissolves. We chose this format for people who find tablets hard to swallow.",
  ],
  [
    "Read the ingredients",
    "Twelvz lists 1,500 mcg of methylcobalamin per strip. That’s a form of vitamin B12. We explain ingredient names alongside the amounts on each box.",
  ],
];
const twelvz = products.find((p) => p.slug === "twelvz")!;

export function Principles() {
  const [open, setOpen] = useState(0);
  return (
    <section
      id="designs"
      className="principles wrap"
      aria-labelledby="principles-title"
    >
      <div className="principleVisual" aria-hidden="true">
        <div className="sampling" data-focus={open}>
          <div className="paperStack">
            {Array.from({ length: twelvz.strips! }, (_, i) => (
              <div
                key={i}
                className="paperLayer"
                style={{ "--n": i } as React.CSSProperties}
              >
                <img
                  src="/images/sachets/twelvz.webp"
                  width="540"
                  height="675"
                  loading="lazy"
                  alt=""
                />
              </div>
            ))}
          </div>
          <StripArt />
          <img
            className="storyBox"
            src="/images/twelvz.webp"
            alt=""
            width="640"
            height="800"
            loading="lazy"
          />
        </div>
      </div>
      <div className="principleCopy">
        <h2 id="principles-title">
          Why <em>strips?</em>
        </h2>
        {values.map(([title, copy], i) => (
          <details
            key={title}
            open={open === i}
            onToggle={(e) => {
              if (e.currentTarget.open) setOpen(i);
            }}
            name="priorities"
          >
            <summary>
              {title}
              <Plus size={22} aria-hidden="true" />
            </summary>
            <p>{copy}</p>
            {i === 2 && <Inspect p={twelvz} />}
          </details>
        ))}
        <a className="compareShortcut" href="/products/">
          Explore all five strips <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
