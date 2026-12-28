import {
  useRef,
  type PointerEvent,
  type DragEvent,
  type MouseEvent,
} from "react";
export function useSwipe(change: (direction: number) => void) {
  const start = useRef({ x: 0, y: 0, moved: false });
  return {
    onDragStart: (e: DragEvent<HTMLElement>) => e.preventDefault(),
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      start.current = { x: e.clientX, y: e.clientY, moved: false };
      if (e.target instanceof Element) e.target.setPointerCapture(e.pointerId);
    },
    onPointerUp: (e: PointerEvent<HTMLElement>) => {
      const x = e.clientX - start.current.x;
      if (
        Math.abs(x) > 46 &&
        Math.abs(x) > Math.abs(e.clientY - start.current.y)
      ) {
        start.current.moved = true;
        change(x > 0 ? -1 : 1);
      }
    },
    onClickCapture: (e: MouseEvent) => {
      if (start.current.moved && e.detail) {
        e.preventDefault();
        e.stopPropagation();
        start.current.moved = false;
      }
    },
  };
}
