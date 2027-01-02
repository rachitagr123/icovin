"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, MoveHorizontal, Check } from "lucide-react";
import "../choice.css";
import { products } from "../data";
import { finishes } from "../finishes";
import { palette, FoilFinish } from "../objects";
import { useArtworkChange } from "../art-transition";
import { AddToCart } from "../shop/add-to-cart";
import { useCatalog } from "../shop/catalog";
import { rupees } from "../shop/money";

import {
  goals,
  groups,
  matchesGroup,
  filterQuery,
  compareUrl,
  groupFrom,
  collectionUrl,
} from "../filters";

export function CollectionGallery() {
  const [group, choose] = useState(0);
  const changeArtwork = useArtworkChange();
  const { bySlug, ready } = useCatalog();
  useEffect(() => {
    const read = () => choose(groupFrom(location.search));
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);
  function selectGroup(index: number) {
    changeArtwork(() => {
      choose(index);
      history.replaceState(history.state, "", collectionUrl(index));
      window.dispatchEvent(new Event("collectionchange"));
    });
  }
  const shown = products.filter((p) => matchesGroup(p, group));
  return (
    <section className="panorama" id="products">
      <div className="panoramaHead">
        <h1>
          The <em>collection</em>
        </h1>
        <div
          className="panoramaFilter"
          role="group"
          aria-label="Filter collection"
        >
          {groups.map((name, i) => (
            <button
              key={name}
              aria-pressed={group === i}
              onClick={() => {
                selectGroup(i);
              }}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="goalRail" role="group" aria-label="Browse by goal">
        {goals.map(([id, name], i) => {
          const index = groups.length + i;
          return (
            <button
              key={id}
              aria-pressed={group === index}
              onClick={() => selectGroup(group === index ? 0 : index)}
            >
              {group === index && <Check size={17} aria-hidden="true" />}
              {name}
            </button>
          );
        })}
      </div>
      <div className="panoramaScenes" data-count={shown.length}>
        {shown.map((p) => (
          <div key={p.slug} className="sceneBuy" style={palette(p)}>
          <a
            className="sceneLink"
            href={"/products/" + p.slug + "/" + filterQuery(group)}
            style={palette(p)}
          >
            <span
              className="scenePack"
              style={{ color: finishes[p.slug].reflection }}
            >
              <img
                src={"/images/thumbnails/" + p.slug + ".webp"}
                alt=""
                width={388}
                height={485}
                className="sceneBox"
                style={{ viewTransitionName: "sachet-" + p.slug }}
              />
              <span className="sceneUnit">
                <img
                  src={"/images/sachets/" + p.slug + ".webp"}
                  alt=""
                  width={540}
                  height={675}
                />
                <FoilFinish slug={p.slug} />
              </span>
            </span>
            <span className="sceneName">
              <strong>{p.name}</strong>
              <span>{p.slug === "visionz" ? "Eye care" : p.goal}</span>
              {shown.length === 1 ? (
                <span className="chosenDescription">{p.description}</span>
              ) : (
                <span className="sceneIngredient">
                  {p.slug === "wingz" ? "AB-Fortis® iron" : p.ingredients[0][0]}
                </span>
              )}
              <small>
                {p.strips ? p.strips + " strips" : "1 strip per sachet"}
                {p.flavour && " · " + p.flavour + " flavour"}
              </small>
              {shown.length === 1 && (
                <span className="chosenLink">
                  Explore {p.name} <ArrowUpRight size={19} aria-hidden="true" />
                </span>
              )}
            </span>
            <ArrowUpRight aria-hidden="true" />
          </a>
          {ready && bySlug(p.slug) && (
            <small>{rupees(bySlug(p.slug)!.price_paise)}</small>
          )}
          <AddToCart slug={p.slug} compact />
          </div>
        ))}
      </div>
      <div className="panoramaNote">
        <small role="status">
          {shown.length} {shown.length === 1 ? "formula" : "formulas"} · Final
          labels pending
        </small>
        <a
          className="compareShortcut"
          href={
            shown.length === 1
              ? "/experience/?product=" + shown[0].slug
              : "/experience/"
          }
        >
          Unwrap a strip <ArrowUpRight size={20} />
        </a>
        <a
          className="compareShortcut"
          href={compareUrl(
            group,
            shown.length === 1 ? shown[0].slug : undefined,
          )}
        >
          Compare strips <MoveHorizontal size={20} />
        </a>
      </div>
    </section>
  );
}
