"use client";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { products } from "./data";
import { Pack, palette } from "./objects";
import { Lake } from "./lake";
import { Seal } from "./identity";
import { useEdition } from "./selection";
import { useSwipe } from "./swipe";

export function Opening() {
  const [index, select] = useEdition();
  const swipe = useSwipe(select);
  const p = products[index];
  return (
    <section
      className="opening"
      data-index={index}
      data-slug={p.slug}
      style={palette(p)}
    >
      {/* The next tab stop after the jump is the collection shortcut. */}
      <div
        id="dissolve"
        role="group"
        tabIndex={-1}
        aria-label="One thin film. On your tongue, it dissolves."
      />
      <div className="screen">
        <Lake p={p} />
        <div className="emberField" aria-hidden="true">
          {Array.from({ length: 36 }, (_, n) => (
            <i
              key={n}
              style={{
                top: ((n * 17) % 84) + 12 + "%",
                left: ((n * 23) % 62) + 36 + "%",
                animationDelay: "-" + ((n * 31) % 93) / 10 + "s",
                animationDuration: (n % 5) + 5 + "s",
              }}
            />
          ))}
        </div>
        <div className="vignette" />
        <div className="statement">
          <div
            key={p.slug}
            className="heroText"
            aria-live="polite"
            aria-atomic="true"
          >
            <div className="byline">
              <Seal slug={p.slug} />
              {p.name}
              <i />
              {p.goal}
            </div>
            <h1>
              <span>{p.title[0]}</span>
              <em>{p.title[1]}</em>
            </h1>
            <p>
              {p.ingredients.length
                ? "Icovin oral strips are supplements that dissolve on your tongue."
                : "A concept for the Icovin oral strip collection. Formula to be confirmed."}
            </p>
          </div>
          <div className="heroActions">
            <a href="#dissolve" className="btn unwrap">
              Unwrap the strip <ArrowDown size={19} />
            </a>
            <a href="#products" className="textlink shopLink">
              Explore collection <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
        <div className="secondAct" aria-hidden="true">
          <div className="filmFallback" />
          <canvas className="filmCanvas" />
        </div>
        <div className="rig">
          <div className="swing">
            <div className="tilt">
              <a
                {...swipe}
                className="packLink"
                href={"/products/" + p.slug + "/"}
                aria-label={"Discover " + p.name}
              >
                <Pack p={p} main />
              </a>
            </div>
          </div>
        </div>

        <div className="heroBar">
          <a href="#dissolve" className="discover">
            <ArrowDown size={22} /> <span>Scroll to discover</span>
          </a>
          <span className="renderNote">Concept render</span>
          <div
            className="slideTools"
            role="group"
            aria-label="Choose a featured pack"
            onKeyDown={(e) => {
              if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
              e.preventDefault();
              const by = e.key === "ArrowRight" ? 1 : -1;
              const buttons = e.currentTarget.querySelectorAll("button");
              const to =
                (Array.from(buttons).indexOf(e.target as HTMLButtonElement) +
                  by +
                  buttons.length) %
                buttons.length;
              buttons[to].focus({ preventScroll: true });
              select(to - index);
            }}
          >
            {products.map((item, i) => (
              <button
                type="button"
                key={item.slug}
                className="dial"
                style={palette(item)}
                aria-label={"Show " + item.name}
                aria-pressed={index === i}
                onClick={() => select(i - index)}
              >
                <Seal slug={item.slug} />
                <span aria-hidden="true">{item.name}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="captions">
          <p className="passage">
            One thin <em>film.</em>
          </p>
          <p className="vanish">
            On your tongue,
            <br />
            <em>it dissolves.</em>
          </p>
          <a href="#products" className="bypass">
            Skip to collection <ArrowDown size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
