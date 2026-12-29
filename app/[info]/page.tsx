import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { notFound } from "next/navigation";
import { Emblems } from "./emblems";
import { questions } from "../questions";
import { Instructions, Labels } from "../shared";
import { ContactForm } from "../contact-form";
import "../editorial.css";

const names: Record<string, string> = {
  "how-strips-work": "How strips work",
  about: "Our story",
  faq: "FAQ",
  contact: "Contact",
  privacy: "Privacy",
  terms: "Terms",
};
export const dynamicParams = false;
export const generateStaticParams = () =>
  Object.keys(names).map((info) => ({ info }));
type Props = { params: Promise<{ info: string }> };
export async function generateMetadata({ params }: Props) {
  const { info } = await params;
  return {
    title: names[info],
    description:
      names[info] + " · Explore the Icovin oral thin film design preview.",
  };
}
const legal = {
  privacy: [
    [
      "About this preview",
      "This site serves its artwork and fonts locally. It uses no analytics, advertising cookies or tracking pixels.",
    ],
    [
      "Enquiry drafts",
      "The enquiry form keeps your draft on the open page. Nothing is submitted or saved to a database. Your browser might remember form entries through autofill. Please leave out personal health information.",
    ],
    [
      "Before launch",
      "Operator contact information, hosting logs, retention, data processors and procedures for privacy requests still need review.",
    ],
  ],
  terms: [
    [
      "Preview use",
      "The designs illustrate an oral film range. Product descriptions and concept artwork may change. Orders and payments are unavailable.",
    ],
    [
      "Product information",
      "Information here is incomplete. It cannot guide personal use or replace a final label or professional advice.",
    ],
    [
      "Before launch",
      "The operator’s details, contact channel, applicable terms of sale and dispute process remain to be confirmed.",
    ],
  ],
};

function Story({ about }: { about: boolean }) {
  return (
    <>
      <section className={"intro narrative " + (about ? "origin" : "format")}>
        <div className="wrap">
          <div className="narrativeWords">
            <h1>{about ? "Our story" : "How strips work"}</h1>
            <p>
              {about
                ? "Our story begins with a strip small enough to hold between two fingers. At Icovin, an Indian supplement brand, we’ve built our collection around this one format."
                : "An oral thin film is a small sheet that dissolves on your tongue. Follow a single strip from the moment you take it out of its sachet."}
            </p>
            <a href={about ? "#designs" : "#how"} className="btn">
              {about ? "Explore the artwork" : "See the steps"}{" "}
              <ArrowDown size={18} />
            </a>
          </div>
          <figure>
            <img
              src={about ? "/images/step0.webp" : "/images/step2.webp"}
              width={1050}
              height={1312}
              alt={
                about
                  ? "A thin amber strip held between fingertips"
                  : "The edge of an oral film dissolving into fine flecks"
              }
              fetchPriority="high"
            />
          </figure>
          <small>Concept render</small>
        </div>
      </section>
      {about ? (
        <Emblems />
      ) : (
        <>
          <Instructions />
          <Labels />
        </>
      )}
    </>
  );
}
function Questions() {
  return (
    <section className="reading folio questions">
      <div className="wrap">
        <div className="folioLead">
          <h1>
            Questions <br />
            <span>&amp;</span> answers
          </h1>
        </div>
        <div className="answerList">
          {questions.map(({ id, question, answer, link }) => (
            <details id={id} key={id}>
              <summary>
                {question}
                <ChevronDown aria-hidden="true" />
              </summary>
              <div>
                <p>{answer}</p>
                {link && (
                  <a className="folioLink" href={link[0]}>
                    {link[1]} <ArrowUpRight />
                  </a>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
function Policy({ info }: { info: keyof typeof legal }) {
  const other = info === "privacy" ? "terms" : "privacy";
  return (
    <article className="reading folio policy">
      <div className="wrap">
        <div className="folioLead">
          <h1>{names[info]}</h1>
          <p>Draft · Requires legal review</p>
          <a className="folioLink" href={"/" + other + "/"}>
            Read the {names[other].toLowerCase()} draft <ArrowRight />
          </a>
        </div>
        <div className="policyBody">
          {legal[info].map(([heading, text]) => (
            <section key={heading}>
              <h2>{heading}</h2>
              <p>{text}</p>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
export default async function Info({ params }: Props) {
  const { info } = await params;
  switch (info) {
    case "how-strips-work":
    case "about":
      return <Story about={info === "about"} />;
    case "faq":
      return <Questions />;
    case "privacy":
    case "terms":
      return <Policy info={info} />;
    case "contact":
      return <ContactForm />;
    default:
      notFound();
  }
}
