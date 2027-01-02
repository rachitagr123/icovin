import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import { ArrowUp } from "lucide-react";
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
import "./ivory.css";
import "./catalogue-motion.css";
import { Find } from "./find";
import { MenuButton } from "./menu";
import { Motion } from "./motion";
import { SiteLinks } from "./site-nav";
import { site } from "./site";
import { StoreProvider } from "./shop/store";
import { StoreActions } from "./shop/header";
import "./store.css";
import type { Metadata } from "next";

const description =
  "Explore Icovin oral thin films, see how a strip dissolves and look inside the range.";
export const metadata: Metadata = {
  icons: {
    icon: [
      {
        url: "/images/studio/icovin-mark-32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/images/studio/icovin-mark.svg",
        type: "image/svg+xml",
        sizes: "any",
      },
    ],
    apple: {
      url: "/images/studio/icovin-mark-180.png",
      sizes: "180x180",
      type: "image/png",
    },
  },
  title: { default: "Icovin — Oral thin films", template: "%s · Icovin" },
  description,
  robots: { index: true, follow: true },
  openGraph: {
    title: "Icovin — Oral thin films",
    description,
    images: ["/images/studio/range.jpg"],
    type: "website",
  },
  metadataBase: new URL(site),
  twitter: {
    card: "summary_large_image",
    description,
    images: ["/images/studio/range.jpg"],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        {/* Enable the incoming transition before the external CSS has loaded. */}
        <style>
          {
            "@media (prefers-reduced-motion: no-preference){@view-transition{navigation:auto}}"
          }
        </style>
      </head>
      <body>
        <StoreProvider>
        <a href="#content" className="skip">
          Skip to content
        </a>
        <header className="masthead">
          <Wordmark />
          <nav className="desktop" aria-label="Main">
            <SiteLinks />
          </nav>
          <Find />
          <StoreActions />
          <Enquire />
          <MenuButton>
            <SiteLinks mobile />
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
            <div className="footBrand">
              <Wordmark />
              <p>
                Supplement strips that dissolve on your tongue, without water.
              </p>
            </div>
            <nav aria-label="Footer">
              <SiteLinks footer />
            </nav>
          </div>
          <div className="fineprint">
            <span>Icovin · Product preview · Illustrative sachets</span>
            <a href="#content" className="totop">
              Back to top <ArrowUp size={16} aria-hidden="true" />
            </a>
          </div>
        </footer>
        <Motion />
        </StoreProvider>
      </body>
    </html>
  );
}
