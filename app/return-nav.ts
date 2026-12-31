// Bring the original masthead back on a deliberate upward scroll.
// Its negative sticky offset lets it leave naturally as the page opens.
export function returnNav() {
  const header = document.querySelector<HTMLElement>("header.masthead");
  if (!header) return;
  const desktop = window.matchMedia(
    "(min-width:1051px) and (min-height:680px) and (aspect-ratio > 4/5)",
  );
  let last = scrollY,
    distance = 0;
  const update = () => {
    const y = Math.max(0, scrollY);
    const delta = last - y;
    last = y;
    if (
      !desktop.matches ||
      y < innerHeight * 0.9 ||
      Math.abs(delta) > innerHeight * 0.65
    ) {
      if (header.hasAttribute("data-return"))
        header.removeAttribute("data-return");
      distance = 0;
      return;
    }
    if (!delta) return;
    distance = (distance * delta < 0 ? 0 : distance) + delta;
    if (distance > 80 && !header.hasAttribute("data-return")) {
      header.setAttribute("data-return", "");
    } else if (distance < -32 && header.hasAttribute("data-return")) {
      header.removeAttribute("data-return");
    }
  };
  window.addEventListener("scroll", update, { passive: true });
  desktop.addEventListener("change", update);
  return () => {
    window.removeEventListener("scroll", update);
    desktop.removeEventListener("change", update);
    header.removeAttribute("data-return");
  };
}
