import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import { Wordmark, Motif } from "./objects";
import "@fontsource-variable/instrument-sans";
import "./style.css";
import { Enquire } from "./enquire";
import "./worlds.css";
import "./story.css";
import "./range.css";
import "./horizon.css";
import "./compare.css";
import "./find.css";
import "./navigation.css";
import { House } from "lucide-react";
import { Find } from "./find";
import { MenuButton } from "./menu";
import { Motion } from "./motion";
import { site } from "./site";
import type { Metadata } from "next";

const description =
  "Explore Icovin oral thin films, see how a strip dissolves and look inside the range.";
export const metadata: Metadata = {
  icons: { icon: "/images/mark.svg" },
  title: { default: "Icovin — Oral thin films", template: "%s · Icovin" },
  description,
  robots: { index: true, follow: true },
  openGraph: {
    title: "Icovin — Oral thin films",
    description,
    images: ["/images/social.jpg"],
    type: "website",
  },
  metadataBase: new URL(site),
  twitter: {
    card: "summary_large_image",
    description,
    images: ["/images/social.jpg"],
  },
};
const nav = [
  ["Collection", "products"],
  ["How strips work", "how-strips-work"],
  ["Our story", "about"],
  ["Compare", "compare"],
  ["FAQ", "faq"],
];
export default function Layout({ children }: { children: React.ReactNode }) {
  const links = nav.map(([text, path]) => (
    <a key={path} href={"/" + path + "/"}>
      {text}
    </a>
  ));
  const home = (
    <a href="/" className="homeJump" aria-label="Home" title="Home">
      <House size={20} aria-hidden="true" />
    </a>
  );
  const experience = <a href="/experience/">Strip experience</a>;
  return (
    <html lang="en-IN">
      <body>
        <a href="#content" className="skip">
          Skip to content
        </a>
        <header className="masthead">
          <Wordmark />
          <nav className="desktop" aria-label="Main">
            {home}
            {links}
          </nav>
          <Find />
          <Enquire />
          <MenuButton>
            {experience}
            {links}
          </MenuButton>
        </header>
        <main id="content">{children}</main>
        <footer>
          <div className="satin">
            <img src="/images/satin.webp" alt="" loading="lazy" />
          </div>
          <div className="invitation">
            <svg
              className="loop"
              viewBox="0 0 1120 286"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {Array.from({ length: 9 }, (_, i) => (
                <path
                  key={i}
                  d={`M-40 ${100 + 6 * i} C235 ${440 - i * 14} 630 ${164 - i * 4} 555 98 C474 ${27 + i * 5} 373 ${381 - i * 15} 1160 ${23 + i * 6}`}
                  stroke="currentColor"
                  strokeWidth=".9"
                  fill="none"
                />
              ))}
            </svg>
            <Enquire footer />
          </div>
          <div className="signature">
            <Motif />
          </div>
          <div className="footRow">
            <Wordmark />
            <nav aria-label="Footer">
              {experience}
              {links}
              <a href="/privacy/">Privacy</a>
              <a href="/terms/">Terms</a>
            </nav>
            <a href="#content" className="totop">
              Back to top ↑
            </a>
          </div>
          <div className="fineprint">
            <span>Design preview · Concept renders · Not for sale</span>
            <img
              loading="lazy"
              src="/images/icovin.jpg"
              width="1600"
              height="533"
              alt="Icovin Premium Healthcare"
            />
          </div>
        </footer>
        <Motion />
      </body>
    </html>
  );
}
