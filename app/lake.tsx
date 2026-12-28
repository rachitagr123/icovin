"use client";
import { useEffect, useRef } from "react";
import type { Product } from "./data";

// Only sample the bottom of the wrapper. Short horizontal runs simulate a
// reflection that breaks up as the ripples move away from the pack.
function Reflection({ slug }: { slug: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const context = canvas.getContext("2d");
    const pack = document.querySelector<HTMLImageElement>(
      ".packLink img.lower",
    );
    if (!context || !pack) return;
    const mirror = document.createElement("canvas");
    mirror.width = canvas.width;
    mirror.height = canvas.height;
    const surface = mirror.getContext("2d");
    if (!surface) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      last = 0,
      show = false,
      ready = false;
    const draw = (ms: number) => {
      if (ms - last > 50 || !frame) {
        last = ms;
        const t = ms / 1050;
        context.clearRect(0, 0, 480, 160);
        for (let y = 0; y < 160; y += 2) {
          const wave =
            Math.sin(y * 0.29 - t) * Math.cos(y * 0.74 + t) * 7 +
            Math.sin(y * 2.7 + t) * 4;
          const offset = wave * (1 + y / 64);
          context.globalAlpha = 0.63 + 0.25 * Math.cos(y * 0.98 + t);
          context.drawImage(mirror, 0, y, 480, 2, offset, y, 480, 2);
        }
      }
      if (!reduce.matches) frame = requestAnimationFrame(draw);
    };
    const refresh = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (!document.hidden && show && ready && scrollY < innerHeight * 0.38)
        draw(performance.now());
    };
    const load = () => {
      if (!pack.naturalWidth) return;
      surface.setTransform(1, 0, 0, -1, 240, 42);
      surface.rotate(Math.PI * 0.057);
      surface.drawImage(pack, -178, -445, 356, 445);
      ready = true;
      refresh();
    };
    if (pack.complete) load();
    else pack.addEventListener("load", load);
    const observer = new IntersectionObserver(([entry]) => {
      show = entry.isIntersecting;
      refresh();
    });
    observer.observe(canvas);
    const scroll = () => {
      if (scrollY < innerHeight * 0.38 !== !!frame && !reduce.matches)
        refresh();
    };
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("visibilitychange", refresh);
    reduce.addEventListener("change", refresh);
    return () => {
      pack.removeEventListener("load", load);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("scroll", scroll);
      reduce.removeEventListener("change", refresh);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [slug]);
  return <canvas ref={ref} width={480} height={160} className="reflection" />;
}

export function Lake({ p }: { p: Product }) {
  return (
    <>
      <div className="atmosphere landscape" aria-hidden="true">
        <img
          key={p.slug}
          alt=""
          src={"/images/scene/" + p.slug + ".webp"}
          fetchPriority="high"
          width="1774"
          height="887"
        />
      </div>
      <div className="waterside" aria-hidden="true">
        <Reflection key={p.slug} slug={p.slug} />
      </div>
    </>
  );
}
