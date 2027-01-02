import "./choice.css";
import "./product-detail.css";
import { CollectionBack, NextProduct } from "./collection-back";
import { StripArt } from "./strip-art";
import { type Product } from "./data";
import { Panel, Instructions } from "./shared";
import { Pack, palette } from "./objects";
import { Seal, StudioLight } from "./identity";
import { Ingredients, ProductStepper } from "./ingredients";
import { Inspect } from "./inspect";
import { ArrowDown, Play } from "lucide-react";
import { AddToCart } from "./shop/add-to-cart";

export function Detail({ p }: { p: Product }) {
  return (
    <article
      style={palette(p)}
      data-slug={p.slug}
      className={"detail " + p.slug}
    >
      <div className="productTop">
        <StudioLight />
        <div className="copy productTitle">
          <nav className="productBrowse" aria-label="Browse strips">
            <CollectionBack />
            <ProductStepper slug={p.slug} />
          </nav>
          <h1>{p.name}</h1>
          <p className="goal">
            <Seal slug={p.slug} />{" "}
            {p.slug === "visionz" ? "Eye care · Screen comfort" : p.goal}
          </p>
        </div>
        <div className="rig">
          <div className="swing">
            <div className="tilt">
              <div className="detailObject">
                <Pack p={p} main />
              </div>
              <div className="looseStrip" aria-hidden="true">
                <StripArt />
              </div>
            </div>
          </div>
          <Inspect p={p} />
        </div>
        <div className="copy productSummary">
          <p>
            {p.description}
            {p.slug !== "twelvz" && (
              <span className="frontNote">
                {p.slug === "snooz" && "Melatonin · 5 mg on the box front"}
                {p.slug === "visionz" && "Orange flavour"}
                {p.slug === "wingz" &&
                  "Intended age group awaiting confirmation."}
                {p.slug === "sparkz" &&
                  "Caffeine amount and box count unconfirmed."}
              </span>
            )}
          </p>
          <div className="packPaths">
            <span>
              {p.strips
                ? p.strips + " single-strip sachets"
                : "1 strip per sachet"}
            </span>
            <a href="#label">
              Label details <ArrowDown size={15} aria-hidden="true" />
            </a>
          </div>
          <AddToCart slug={p.slug} />
          <div className="detailActions">
            <a href="#inside" className="outlineBtn">
              See ingredients <ArrowDown size={18} aria-hidden="true" />
            </a>
            <a className="watchStrip" href={"/experience/?product=" + p.slug}>
              <Play size={16} aria-hidden="true" /> Watch it open
            </a>
          </div>
        </div>
      </div>
      <Ingredients p={p} />
      <Instructions slug={p.slug} />
      <section className="wrap split spaceBlock" id="label">
        <div className="heading">
          <h2>Label details</h2>
          <p>
            These details come from the front of the {p.name} box. Check the
            full, approved label before use.
          </p>
        </div>
        <Panel p={p} />
      </section>
      <NextProduct slug={p.slug} />
    </article>
  );
}
