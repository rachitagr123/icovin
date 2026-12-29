"use client";

import { useState } from "react";
import { ArrowUpRight, Layers } from "lucide-react";
import { featured } from "../data";
import { palette } from "../objects";
import { Seal } from "../identity";

const series = (n: number) => Array.from({ length: n }, (_, i) => i);

function Moon() {
  return (
    <g transform="rotate(44 300 300)">
      {series(40).map((i) => {
        const t = i / 39;
        return (
          <path
            key={i}
            strokeWidth={i % 5 === 0 ? 1.65 : 0.68}
            d={`M137 221 C${57 + t * 105} ${512 - t * 145} ${543 - t * 105} ${512 - t * 145} 463 221`}
          />
        );
      })}
      {series(22).map((i) => (
        <path
          key={i}
          opacity=".5"
          strokeWidth=".6"
          d={`M137 221 Q${130 + 7.2 * i} 398 ${210 + 8.4 * i} 418`}
        />
      ))}
    </g>
  );
}

function Iris() {
  return (
    <g>
      {series(72).map((i) => (
        <path
          d="M300 261 Q313 239 300 219 Q287 239 300 261Z"
          key={i}
          strokeWidth=".92"
          transform={`rotate(${5 * i} 300 300)`}
        />
      ))}
      {[35, 39, 80, 84].map((r) => (
        <circle key={r} cx="300" cy="300" r={r} />
      ))}
      <circle cx="282" cy="281" r="8" fill="currentColor" />
      {series(15).map((i) => (
        <path
          key={i}
          strokeWidth={i === 0 ? 2 : 0.83}
          d={`M114 321 Q${285 - i * 2} ${130 - i * 4} 486 ${307 - i * 2} Q${312 + i * 2} ${454 + i * 2} 114 321Z`}
        />
      ))}
      {series(31).map((i) => (
        <path
          key={i}
          strokeWidth="1"
          transform={`rotate(${i * 6 - 90} 300 308)`}
          d={`M300 197 L300 ${i % 3 ? 161 : 139}`}
        />
      ))}
    </g>
  );
}

function Engraving({ moon }: { moon: boolean }) {
  return (
    <svg
      viewBox="0 0 600 600"
      className="engraving"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
    >
      <g opacity=".63">
        <path d="M30 300H570M300 30V570" strokeDasharray="1 5" />
        <circle cx="300" cy="300" r="246" strokeDasharray="2 5" />
        <circle cx="300" cy="300" r="210" strokeWidth=".7" />
        <circle
          cx="300"
          cy="300"
          r="225"
          strokeWidth=".65"
          strokeDasharray="1 3"
        />
      </g>
      <g className="revolution">
        {series(90).map((i) => (
          <path
            key={i}
            transform={`rotate(${i * 4} 300 300)`}
            strokeWidth={i % 5 ? 0.7 : 1.4}
            d={`M300 62v${i % 5 ? 5 : 11}`}
          />
        ))}
        {[11, 57, 114, 191, 255, 307].map((r, i) => (
          <circle
            key={r}
            cx="300"
            cy="54"
            r={i % 2 ? 3 : 6}
            fill="currentColor"
            transform={`rotate(${r} 300 300)`}
          />
        ))}
      </g>
      <g className="inscription">{moon ? <Moon /> : <Iris />}</g>
      <g className="flecks">
        {(moon
          ? [
              [300, 300, 1.4],
              [386, 207, 0.72],
              [424, 311, 0.55],
              [241, 229, 0.52],
              [343, 366, 0.39],
              [300, 90, 0.8],
              [90, 300, 1],
              [510, 300, 0.7],
              [300, 510, 0.6],
            ]
          : [
              [300, 90, 1],
              [90, 300, 0.93],
              [510, 300, 1],
              [300, 510, 0.65],
              [425, 180, 0.53],
              [182, 416, 0.6],
            ]
        ).map(([x, y, k], i) => (
          <path
            key={i}
            fill="currentColor"
            stroke="none"
            d="M0 -28 Q1 -1 21 0 Q1 1 0 28 Q-1 1 -21 0 Q-1 -1 0 -28"
            transform={`translate(${x} ${y}) scale(${k})`}
          />
        ))}
      </g>
    </svg>
  );
}

export function Emblems() {
  const [index, select] = useState(0);
  const [foil, reveal] = useState(false);
  const p = featured[index];
  return (
    <section id="designs" className="emblems" style={palette(p)}>
      <div className="wrap">
        <div className="engravingWords">
          <h2>
            From line <em>to foil.</em>
          </h2>
          <div role="group" aria-label="Choose a design" className="chooseArt">
            {featured.map((item, i) => (
              <button
                key={item.slug}
                aria-pressed={i === index}
                onClick={() => select(i)}
              >
                <Seal slug={item.slug} />
                {item.name}
              </button>
            ))}
          </div>
          <div className="studyText" aria-live="polite">
            <p key={index}>{p.artNote}</p>
            <a className="compareShortcut" href={"/products/" + p.slug + "/"}>
              Explore {p.name}
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
        <div className="studyArt">
          <div className="studyLens" data-foil={foil}>
            <div key={p.slug} className="artSwitch">
              <Engraving moon={index === 0} />
              <div className="foilCrop" data-design={p.slug}>
                <img
                  src={"/images/sachets/" + p.slug + ".webp"}
                  loading="lazy"
                  width="640"
                  height="800"
                  alt=""
                />
              </div>
            </div>
          </div>
          <button className="foilSwitch" onClick={() => reveal(!foil)}>
            <Layers size={18} />
            {foil ? "Show the drawing" : "Show the foil"}
          </button>
          <small>Design study · Concept render</small>
        </div>
      </div>
    </section>
  );
}
