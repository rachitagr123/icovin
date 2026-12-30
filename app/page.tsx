import { pageMeta } from "./site";
import { ArrowUpRight, Plus } from "lucide-react";
import { ingredientKey, products } from "./data";
import { questions } from "./questions";
import { Studio } from "./studio";
import "./company.css";

const description =
  "Icovin is an Indian nutrition company making supplement strips that dissolve on your tongue without water. Explore five different formulas.";
const title = "Icovin — Dissolving supplement strips";
export const metadata = pageMeta("/", title, description);
const range = ["sparkz", "visionz", "wingz", "snooz", "twelvz"].map((slug) =>
  products.find((p) => p.slug === slug)!,
);
const ingredientHref = (slug: string, name: string) =>
  "/products/" + slug + "/?ingredient=" + ingredientKey(name) + "#inside";

function FormulaGuide() {
  return (
    <section
      className="companyClose"
      id="formulas"
      aria-labelledby="formulaTitle"
    >
      <div className="formulaHeading">
        <h2 id="formulaTitle">
          Inside <em>our strips.</em>
        </h2>
        <a className="studioLink" href="/compare/">
          Compare strips <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
      <div className="formulaShelf">
        {range.map(({ slug, name, goal }) => (
          <a key={slug} href={"/products/" + slug + "/"}>
            <div className="boxPortrait">
              <img
                alt=""
                width="388"
                height="485"
                src={"/images/thumbnails/" + slug + ".webp"}
                loading="lazy"
              />
            </div>
            <div>
              <h3>{name}</h3>
              <span>{goal}</span>
            </div>
            <ArrowUpRight size={22} aria-hidden="true" />
          </a>
        ))}
      </div>
      <div className="formulaQuestions">
        <details>
          <summary>
            Which ingredients are in each strip?
            <Plus aria-hidden="true" />
          </summary>
          <div className="formulaIndex">
            {range.map(({ slug, name, ingredients }) => (
              <div key={slug}>
                <h3>{name}</h3>
                <div>
                  {ingredients.map(([ingredient, amount]) => (
                    <a key={ingredient} href={ingredientHref(slug, ingredient)}>
                      {ingredient}
                      {amount && " · " + amount}{" "}
                      <ArrowUpRight aria-hidden="true" size={16} />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <a className="studioLink" href="/ingredients/">
            Open the ingredient guide{" "}
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </details>
        {questions
          .filter((q) => ["box", "format"].includes(q.id))
          .map(({ question, answer, link, id }) => (
            <details key={id}>
              <summary>
                {question}
                <Plus aria-hidden="true" />
              </summary>
              <p>
                {answer}{" "}
                {link && (
                  <a href={link[0]}>
                    {link[1]} <ArrowUpRight aria-hidden="true" size={16} />
                  </a>
                )}
              </p>
            </details>
          ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Studio />
      <FormulaGuide />
    </>
  );
}
