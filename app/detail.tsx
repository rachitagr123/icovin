import { CollectionBack } from "./collection-back";
import { StripArt } from "./strip-art";
import { products, type Product } from "./data";
import { Panel, Instructions } from "./shared";
import { Pack, palette } from "./objects";
import { Seal, StudioLight } from "./identity";
import { Ingredients } from "./ingredients";
import { Inspect } from "./inspect";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export function Detail({ p }: { p: Product }) {
  const next = products[(products.indexOf(p) + 1) % products.length];

  return (
    <article
      style={palette(p)}
      data-slug={p.slug}
      className={"detail " + p.slug}
    >
      <div className="productTop">
        <StudioLight />
        <div className="copy">
          <CollectionBack />
          <h1>{p.name}</h1>
          <p className="goal">
            <Seal slug={p.slug} /> {p.goal}
          </p>
          <p>{p.description}</p>
          <div className="detailActions">
            <a href="#inside" className="btn">
              See ingredients <ArrowDown size={20} />
            </a>
            <Inspect p={p} />
          </div>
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
        </div>
        <small>
          {p.strips ? `${p.strips} sachets · ` : ""}1 strip per sachet
        </small>
      </div>
      <Ingredients p={p} />
      <Instructions slug={p.slug} />
      <section className="wrap split spaceBlock" id="label">
        <div className="heading">
          <h2>Label details</h2>
          <p>
            This preview is incomplete. Check the approved product label before
            use.
          </p>
        </div>
        <Panel p={p} />
      </section>
      <a
        href={"/products/" + next.slug + "/"}
        className="nextProduct"
        style={palette(next)}
      >
        <span>Next in the collection</span>
        <em>
          {next.name} <ArrowUpRight />
        </em>
        <img
          loading="lazy"
          src={"/images/thumbnails/" + next.slug + ".webp"}
          alt=""
          width="400"
          height="500"
        />
      </a>
    </article>
  );
}
