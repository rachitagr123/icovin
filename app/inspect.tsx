"use client";
import { useRef, useState } from "react";
import { Eye, Minus, Plus, X, RotateCcw } from "lucide-react";
import type { Product } from "./data";
import { palette } from "./objects";
const clamp = (v: number, l: number, h: number) => Math.max(l, Math.min(v, h));
export function Inspect({ p }: { p: Product }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [loaded, setLoaded] = useState(false);
  const move = (x: number, y: number, z = zoom) => {
    const edge = 50 * (z - 1);
    setOffset({ x: clamp(x, -edge, edge), y: clamp(y, -edge, edge) });
  };
  function magnify(by: number) {
    const z = clamp(zoom + by, 1, 3);
    setZoom(z);
    move(offset.x, offset.y, z);
  }
  return (
    <>
      <button
        className="inspect"
        aria-haspopup="dialog"
        onClick={() => {
          setLoaded(true);
          magnify(-3);
          dialog.current?.showModal();
        }}
        aria-label={"Inspect " + p.name + " pack"}
      >
        <Eye size={20} /> Inspect pack
      </button>
      <dialog
        className="viewer"
        ref={dialog}
        style={palette(p)}
        aria-label={p.name + " concept artwork"}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className="viewerInner">
          <div className="viewerHeading">
            <span>{p.name}</span> Concept render
            <button
              onClick={() => dialog.current?.close()}
              aria-label="Close artwork"
            >
              <X />
            </button>
          </div>
          <div
            className="viewport"
            role="group"
            tabIndex={0}
            aria-label="Use plus and minus to zoom and arrow keys to move the artwork"
            data-zoom={zoom}
            onPointerDown={(e) => {
              if (e.button === 0) {
                e.currentTarget.setPointerCapture(e.pointerId);
                drag.current = { x: e.clientX, y: e.clientY };
              }
            }}
            onPointerMove={(e) => {
              if (
                !drag.current ||
                !e.currentTarget.hasPointerCapture(e.pointerId)
              )
                return;
              move(
                offset.x +
                  (100 * (e.clientX - drag.current.x)) /
                    e.currentTarget.clientWidth,
                offset.y +
                  (100 * (e.clientY - drag.current.y)) /
                    e.currentTarget.clientHeight,
              );
              drag.current = { x: e.clientX, y: e.clientY };
            }}
            onLostPointerCapture={() => {
              drag.current = null;
            }}
            onKeyDown={(e) => {
              if (e.key.startsWith("Arrow")) {
                e.preventDefault();
                move(
                  offset.x +
                    (e.key === "ArrowLeft"
                      ? 10
                      : e.key === "ArrowRight"
                        ? -10
                        : 0),
                  offset.y +
                    (e.key === "ArrowUp"
                      ? 10
                      : e.key === "ArrowDown"
                        ? -10
                        : 0),
                );
              } else if (e.key === "+" || e.key === "=") magnify(0.5);
              else if (e.key === "-") magnify(-0.5);
            }}
          >
            {loaded && (
              <img
                src={"/images/" + p.slug + ".webp"}
                alt={
                  p.name +
                  " foil with " +
                  p.motif.toLowerCase() +
                  " illustration"
                }
                draggable={false}
                style={{
                  transform:
                    "translate(" +
                    offset.x +
                    "%," +
                    offset.y +
                    "%) scale(" +
                    zoom +
                    ")",
                }}
              />
            )}
          </div>
          <div className="viewerTools">
            <button
              onClick={() => magnify(-0.5)}
              disabled={zoom === 1}
              aria-label="Zoom out"
            >
              <Minus />
            </button>
            <output aria-label="Magnification">{zoom}×</output>
            <button
              onClick={() => magnify(0.5)}
              disabled={zoom === 3}
              aria-label="Zoom in"
            >
              <Plus />
            </button>
            <button onClick={() => magnify(-3)} aria-label="Reset artwork">
              <RotateCcw size={19} />
            </button>
          </div>
          <p>
            {zoom === 1
              ? "Zoom in to see the foil detail."
              : "Drag the pack or use the arrow keys."}
          </p>
        </div>
      </dialog>
    </>
  );
}
