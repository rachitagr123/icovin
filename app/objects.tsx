import type { CSSProperties } from "react";
import { products, type Product } from "./data";
export const count = (i: number) => String(i + 1).padStart(2, "0");
export function palette(p: Product) {
  const index = products.indexOf(p);
  return {
    "--tone": p.accent,
    "--pack-transition": "sachet-" + p.slug,
    "--angle": p.angle + "deg",
    "--base": p.base,
    "--index": index,
    "--stream": p.stream,
  } as CSSProperties;
}
export { Wordmark } from "./identity";
export function Pack({
  p,
  main = false,
  unit = false,
}: {
  p: Product;
  main?: boolean;
  unit?: boolean;
}) {
  const image =
    (unit ? "/images/sachets/" : main ? "/images/" : "/images/thumbnails/") +
    p.slug +
    ".webp";
  return (
    <div className="sachet" style={palette(p)} data-single={unit}>
      <img
        alt={
          p.name +
          (unit ? " single-strip sachet illustration" : " supplement strip box")
        }
        className={unit ? "lower" : ""}
        src={image}
        width="640"
        loading={main ? "eager" : "lazy"}
        height="800"
        fetchPriority={main ? "high" : undefined}
        draggable={false}
      />
      {unit && (
        <div className="tear">
          <img src={image} alt="" draggable={false} />
        </div>
      )}
      {unit && <canvas aria-hidden="true" className="foilCanvas" />}
      <div className="glint" aria-hidden="true" />
    </div>
  );
}
export function Motif() {
  return (
    <svg
      className="star"
      width="38"
      height="38"
      viewBox="0 0 80 80"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M40 0C37 36 36 37 0 40C36 43 37 44 40 80C43 44 44 43 80 40C44 37 43 36 40 0" />
      <path d="M20 20L40 38L60 20L42 40L60 60L40 42L20 60L38 40Z" />
    </svg>
  );
}

export function FoilFinish({ slug }: { slug: string }) {
  return (
    <span
      aria-hidden="true"
      className="foilFinish"
      style={{ maskImage: "url(/images/sachets/" + slug + ".webp)" }}
    />
  );
}
