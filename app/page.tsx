import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Coast } from "./coast";
import "./company.css";

const description =
  "Meet Icovin, an Indian nutrition company making oral thin films for everyday life. Discover why we chose a strip and how it fits into a busy day.";
const title = "Icovin — Wellness for life in motion";
const images = ["/images/company/dawn-1700.webp"];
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
    copy: "We put nutrients into a thin film that dissolves on your tongue without water. Each box holds 30 individually sealed strips. Take just one pouch with you.",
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

function CompanyHero() {
  return (
    <section className="companyHero" aria-labelledby="companyTitle">
      <div className="dawn">
        <img
          alt=""
          width={1672}
          height={941}
          src="/images/company/dawn-1700.webp"
          srcSet="/images/company/dawn-1000.webp 1000w, /images/company/dawn-1700.webp 1672w"
          sizes="100vw"
          fetchPriority="high"
        />
      </div>
      <div className="companyLead">
        <h1 id="companyTitle">
          <span>Wellness for</span> <em>life in motion.</em>
        </h1>
        <p>
          We’re Icovin, an Indian nutrition company. We make supplements in thin
          strips that dissolve on your tongue.
        </p>
        <a className="btn" href="/experience/">
          Explore our strips <ArrowUpRight size={20} aria-hidden="true" />
        </a>
      </div>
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
                <img
                  loading="lazy"
                  decoding="async"
                  alt={c.alt}
                  width={1774}
                  height={887}
                  src="/images/company/chapters-1800.webp"
                />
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
