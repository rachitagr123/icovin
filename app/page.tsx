import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Coast } from "./coast";
import "./company.css";

const description =
  "Icovin is an Indian nutrition company making supplement strips that dissolve on your tongue without water. Explore five different formulas.";
const title = "Icovin — Dissolving supplement strips";
const images = ["/images/company/strips-1254.webp"];
export const metadata = {
  title: { absolute: title },
  description,
  openGraph: { title, description, images, type: "website" },
  twitter: { card: "summary_large_image", title, description, images },
};

const chapters = [
  {
    id: "purpose",
    name: "Why we exist",
    title: ["Out the", "door."],
    copy: "The bus is here. Your supplements are still on the kitchen shelf. We started Icovin to make a routine easier to keep on the days that get away from you.",
    link: "Our story",
    href: "/about/",
    alt: "A commuter walks past a red bus in the morning light.",
  },
  {
    id: "format",
    name: "What we make",
    title: ["Paper", "thin."],
    copy: "Each sachet holds one paper-thin strip. Slip a sachet into your pocket and leave the box at home.",
    link: "How strips work",
    href: "/how-strips-work/",
    alt: "An illustration of the thin, flexible film between two fingers.",
  },
  {
    id: "ambition",
    name: "Our goal",
    title: ["A habit", "that fits."],
    copy: "Our goal is to make daily nutrition easier for families across India. That means showing what’s in each strip, how much and why, in language you can understand at a glance.",
    link: "Explore the collection",
    href: "/products/",
    alt: "A father lifts his laughing daughter into the sunlight.",
  },
];

// An engraved sunrise. Only the lettering turns as the landscape recedes.
function SunSeal() {
  return (
    <svg
      aria-hidden="true"
      className="sunSeal"
      viewBox="0 0 130 130"
      fill="none"
    >
      <defs>
        <path
          id="sunRim"
          d="M65 65m-51 0a51 51 0 1 1 102 0a51 51 0 1 1 -102 0"
        />
      </defs>
      <text fill="currentColor" fontSize="10.5" letterSpacing="2.05">
        <textPath href="#sunRim" textLength="320">
          ICOVIN ✦ PREMIUM HEALTHCARE ✦{" "}
        </textPath>
      </text>
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <path d="M48 70a17 17 0 0 1 34 0M26 70h78" />
        {Array.from({ length: 21 }, (_, i) => (
          <path
            key={i}
            transform={`rotate(${i * 8.4 - 84} 65 70)`}
            d={`M65 48V${i % 2 ? 37 : 31}`}
          />
        ))}
        <path d="M30 76h70M37 82h56M47 88h36M58 94h14" />
      </g>
    </svg>
  );
}

function StripIllustration() {
  return (
    <div className="stripScene">
      <div className="stripPainting">
        <picture>
          <source
            type="image/avif"
            srcSet="/images/company/strips-740.avif 740w, /images/company/strips-1254.avif 1254w"
            sizes="(max-aspect-ratio: 1/1) min(104vw, 49svh), min(60vw, 100svh)"
          />
          <img
            src="/images/company/strips-1254.webp"
            srcSet="/images/company/strips-740.webp 740w, /images/company/strips-1254.webp 1254w"
            sizes="(max-aspect-ratio: 1/1) min(104vw, 49svh), min(60vw, 100svh)"
            alt="A single thin strip slides out of an open sachet in front of the illustrated Snooz and Visionz boxes."
            width={1254}
            height={1254}
            fetchPriority="high"
          />
        </picture>
        <div className="foilLight" aria-hidden="true">
          <div />
        </div>
        <a
          className="snoozBox"
          href="/products/snooz/"
          aria-label="Explore Snooz for sleep and relaxation"
        >
          <ArrowUpRight aria-hidden="true" />
        </a>
        <a
          className="visionzBox"
          href="/products/visionz/"
          aria-label="Explore Visionz for screen comfort"
        >
          <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

function CompanyHero() {
  return (
    <section className="companyHero" aria-labelledby="companyTitle">
      <div className="dawn">
        <picture>
          <source
            type="image/avif"
            srcSet="/images/company/railway-1000.avif 1000w, /images/company/railway-1700.avif 1672w"
            sizes="100vw"
          />
          <img
            alt=""
            width={1672}
            height={941}
            src="/images/company/railway-1700.webp"
            srcSet="/images/company/railway-1000.webp 1000w, /images/company/railway-1700.webp 1672w"
            sizes="100vw"
            fetchPriority="low"
          />
        </picture>
        <div className="paperWash" aria-hidden="true" />
      </div>
      <div className="companyLead">
        <h1 id="companyTitle">
          <span>Supplements</span> <em>in a strip.</em>
        </h1>
        <p>
          We’re Icovin, an Indian nutrition company. We make five kinds of
          supplement strips that dissolve on your tongue without water.
        </p>
        <div className="stripActions">
          <a className="btn" href="/products/">
            Explore our strips <ArrowUpRight size={20} aria-hidden="true" />
          </a>
          <a className="openOne" href="/experience/">
            Unwrap one
          </a>
        </div>
      </div>
      <StripIllustration />
      <a className="purposeLink" href="#purpose">
        <span>
          <ArrowDown size={19} aria-hidden="true" />
        </span>
        Discover our purpose
      </a>
      <SunSeal />
    </section>
  );
}

function City() {
  return (
    <section className="companyClose" aria-labelledby="cityTitle">
      <div className="cityView" aria-hidden="true">
        <Coast />
        <svg viewBox="0 0 1200 600">
          {/* Keep the glass and hands registered to the waterfront's own coordinates. */}
          <g fill="#ffe2a3" className="windowLight">
            {[
              [111, 223, 7, 23],
              [122, 226, 7, 22],
              [191, 241, 9, 20],
              [204, 242, 8, 20],
              [196, 300, 8, 23],
              [207, 301, 7, 22],
              [190, 361, 9, 25],
              [204, 361, 9, 25],
              [274, 289, 8, 12],
              [286, 289, 8, 12],
              [275, 369, 10, 18],
              [287, 369, 8, 18],
              [335, 296, 7, 13],
              [345, 298, 6, 13],
              [364, 348, 6, 15],
              [382, 350, 7, 15],
              [486, 327, 10, 9],
              [506, 329, 10, 9],
              [544, 336, 8, 9],
              [566, 338, 8, 8],
            ].map(([x, y, width, height]) => (
              <rect
                key={x + "-" + y}
                x={x}
                y={y}
                width={width}
                height={height}
                rx=".8"
              />
            ))}
          </g>
          <g transform="translate(652.5 290.2)">
            <circle r="5.4" fill="#fff3d8" />
            <g stroke="#593628" strokeLinecap="round">
              <path className="towerMinute" d="M0 0V-4.8" strokeWidth="1.05" />
              <path
                className="towerHour"
                d="M0 0L-2.9 -1.6"
                strokeWidth="1.45"
              />
            </g>
          </g>
          <g
            className="seaLight"
            fill="none"
            stroke="#fff4ce"
            strokeLinecap="round"
          >
            <path d="M420 464h24m7 0h9m50 -32h19m-47 13h21m15 0h5" />
            <path d="M504 476h19m35 -29h13m-18 26h37m-11 -36h17" />
            <path d="M612 470h24m-24 -52h18m39 38h28m10 0h8" />
            <path d="M764 448h31m16 0h14m-35 32h25m49 -59h26" />
          </g>
          <g className="seabirds" fill="#563a31">
            {[
              [0, 0, 1],
              [-46, -16, 0.75],
              [-99, 8, 0.57],
              [-43, 24, 0.52],
              [-132, -18, 0.66],
            ].map(([x, y, s], i) => (
              <g transform={`translate(${x} ${y}) scale(${s})`} key={i}>
                <path
                  className="wings"
                  d="M0 0Q-8 -14 -25 -10Q-10 -9 0 4Q9 -7 23 -6Q9 -10 0 0Z"
                />
              </g>
            ))}
          </g>
        </svg>
      </div>
      <h2 id="cityTitle">
        <span>Wherever</span> <em>life takes you.</em>
      </h2>
      <a className="btn" href="/products/">
        View the collection <ArrowUpRight size={20} aria-hidden="true" />
      </a>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <div className="companyReel">
        <div className="companyStage">
          <CompanyHero />
          {chapters.map((c, i) => (
            <section
              className="dayChapter"
              id={c.id}
              key={c.id}
              aria-labelledby={c.id + "Title"}
              tabIndex={-1}
            >
              <div className="dayTitle">
                <div className="dayByline">
                  <span>0{i + 1}</span>
                  {c.name}
                </div>
                <h2 id={c.id + "Title"}>
                  <span>{c.title[0]}</span> <em>{c.title[1]}</em>
                </h2>
              </div>
              <div className="dayFrame">
                <picture>
                  <source
                    type="image/avif"
                    srcSet="/images/company/journey-1160.avif 1160w, /images/company/journey-1800.avif 1774w"
                    sizes="(max-aspect-ratio: 1/1) 86svh, min(93vw, 144svh)"
                  />
                  <img
                    loading="lazy"
                    decoding="async"
                    alt={c.alt}
                    width={1774}
                    height={887}
                    src="/images/company/journey-1800.webp"
                    srcSet="/images/company/journey-1160.webp 1160w, /images/company/journey-1800.webp 1774w"
                    sizes="(max-aspect-ratio: 1/1) 86svh, min(93vw, 144svh)"
                  />
                </picture>
              </div>
              <div className="dayReason">
                <p>{c.copy}</p>
                <a className="outlineBtn" href={c.href}>
                  {c.link} <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </div>
            </section>
          ))}
          <nav className="dayPager" aria-label="Company chapters">
            {chapters.map((c) => (
              <a
                key={c.id}
                href={"#" + c.id}
                aria-label={c.name}
                title={c.name}
              >
                <span />
              </a>
            ))}
          </nav>
        </div>
      </div>
      <City />
    </>
  );
}
