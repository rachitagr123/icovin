import { PackBridge, GuideLink } from "../learning";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { pageMeta } from "../site";
import { FilmStudy } from "./study";
import "./science.css";

export const metadata = pageMeta(
  "/science/",
  "Inside the strip",
  "Follow an oral thin film from first contact with saliva to ingredient release, and see how release differs from absorption.",
);

const papers = [
  [
    "Materials",
    "2021",
    "How polymers hold a film together",
    "https://www.mdpi.com/1996-1944/14/17/4872",
  ],
  [
    "Pharmaceutics",
    "2022",
    "How saliva breaks down a film",
    "https://www.mdpi.com/1999-4923/14/4/820",
  ],
  [
    "Pharmaceutics",
    "2023",
    "How formulation affects release and absorption",
    "https://www.mdpi.com/1999-4923/15/12/2753",
  ],
];

export default function Science() {
  return (
    <article className="sciencePage">
      <FilmStudy />

      <section className="sciAfter">
        <div className="wrap">
          <div>
            <p className="sciCaption">After release</p>
            <h2>
              Where do the <em>ingredients go?</em>
            </h2>
          </div>
          <div className="sciExplain">
            <p>
              You swallow the released ingredients with your saliva. For many
              films, absorption happens mainly in the digestive tract. Some
              ingredients can also pass through the lining of the mouth.
            </p>
            <p>
              A strip can dissolve quickly without speeding up absorption. The
              ingredient and its formulation influence how much your body
              absorbs and how long that takes.
            </p>
            <GuideLink />
          </div>
        </div>
      </section>
      <PackBridge />
      <section className="wrap sciSources">
        <div>
          <h2>
            Further <em>reading</em>
          </h2>
          <p>
            These reviews cover oral films in general. They don’t measure how
            quickly Icovin strips dissolve or how much your body absorbs from
            them.
          </p>
        </div>
        <div>
          {papers.map(([journal, year, title, url]) => (
            <a key={year} href={url}>
              <span>
                <small>
                  {journal} · {year}
                </small>
                {title}
              </span>
              <ArrowUpRight size={24} aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>
      <nav className="sciNext wrap" aria-label="Continue exploring">
        <a href="#pack">
          Back to the box <ArrowRight size={21} aria-hidden="true" />
        </a>
        <a href="/products/">
          Explore our strips <ArrowRight size={21} aria-hidden="true" />
        </a>
      </nav>
    </article>
  );
}
