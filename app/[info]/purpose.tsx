"use client";

import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { StripArt } from "../strip-art";
import { Inspect } from "../inspect";
import { products } from "../data";

const values = [
  [
    "What fits in a pocket?",
    "One sachet. We wrap each strip separately, so you can leave the box at home. Here’s what the ten sachets in a box of Twelvz look like.",
  ],
  [
    "What if there’s no water?",
    "The film dissolves on your tongue. If you find tablets hard to swallow, you’ll know why that matters.",
  ],
  [
    "What’s behind a long name?",
    "Take methylcobalamin. It’s a form of vitamin B12. On the Twelvz box you’ll see 1,500 mcg per film. You can zoom in and read it for yourself.",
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
