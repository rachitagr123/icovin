"use client";
import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { StripArt } from "../strip-art";
import { makeFilm } from "./film";

const chapters = [
  [
    "The film",
    "How a strip",
    "dissolves.",
    "An oral thin film holds ingredients in a flexible sheet. Long chains of molecules called polymers give the strip its shape.",
  ],
  [
    "Hydration",
    "A little",
    "moisture.",
    "The polymers draw in water from your saliva. As the strip softens on your tongue, it starts to lose its shape. No glass of water needed.",
  ],
  [
    "Release",
    "Ingredients",
    "disperse.",
    "The softened film loses its structure and releases its ingredients. Some dissolve in saliva. Others mix with it as tiny particles.",
  ],
];

export function FilmStudy() {
  const reel = useRef<HTMLElement>(null);
  const jump = useRef<(index: number) => void>(() => {});
  useEffect(() => {
    const root = reel.current!;
    const screen = root.querySelector<HTMLElement>(".sciScreen")!;
    const canvas = root.querySelector("canvas")!;
    const draw = makeFilm(canvas);
    if (!draw) return;
    let current = 0;
    let disposed = false;
    let stop = () => {};
    const resize = new ResizeObserver(() => draw(current));
    resize.observe(canvas);
    root.classList.add("painted");
    draw(0);
    const copy = root.querySelectorAll<HTMLElement>(".sciChapter");
    const controls =
      root.querySelectorAll<HTMLButtonElement>(".sciSteps button");
    async function animate() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const mq = gsap.matchMedia();
      stop = () => mq.revert();
      mq.add(
        "(prefers-reduced-motion: no-preference) and (min-height: 650px) and (min-width: 350px)",
        () => {
          root.classList.add("scrubbing");
          const scene = { t: 0 };
          let stage = -1;
          const update = () => {
            current = scene.t;
            const next = current < 0.25 ? 0 : current < 0.7 ? 1 : 2;
            if (stage !== next) {
              stage = next;
              controls.forEach((button, i) => {
                if (i === stage) button.setAttribute("aria-current", "step");
                else button.removeAttribute("aria-current");
              });
              copy.forEach((el, i) => {
                el.classList.toggle("isCurrent", i === stage);
              });
              root.dataset.stage = String(stage);
            }
            screen.style.setProperty("--read", String(current));
            draw(current);
          };
          update();
          gsap.fromTo(
            ".bridgeArt img",
            { rotation: -17, y: 62, scale: 0.88 },
            {
              rotation: -6,
              y: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: ".packBridge",
                start: "top bottom",
                end: "center 56%",
                scrub: 0.28,
              },
            },
          );
          gsap.fromTo(
            ".bridgeList a",
            { y: 24 },
            {
              y: 0,
              stagger: 0.16,
              scrollTrigger: {
                trigger: ".bridgeList",
                start: "top bottom",
                end: "center 62%",
                scrub: 0.3,
              },
            },
          );
          const film = gsap.to(scene, {
            t: 1,
            duration: 1,
            ease: "none",
            onUpdate: update,
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: () => "+=" + (root.offsetHeight - screen.offsetHeight),
              scrub: 0.23,
              invalidateOnRefresh: true,
            },
          });
          jump.current = (index) => {
            const st = film.scrollTrigger!;
            window.scrollTo({
              top: st.start + (st.end - st.start) * [0, 0.49, 0.8][index],
              behavior: "smooth",
            });
          };
          gsap.fromTo(
            ".sciAfter .wrap",
            { y: 55 },
            {
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: ".sciAfter",
                start: "top bottom",
                end: "top 28%",
                scrub: true,
              },
            },
          );
          gsap.fromTo(
            ".sciSources a",
            { y: 28 },
            {
              y: 0,
              stagger: 0.13,
              ease: "power1.out",
              scrollTrigger: {
                trigger: ".sciSources",
                start: "top 90%",
                end: "center 70%",
                scrub: 0.35,
              },
            },
          );
          return () => {
            root.classList.remove("scrubbing");
            copy.forEach((el) => el.classList.remove("isCurrent"));
            jump.current = () => {};
            current = 0;
            draw(0);
          };
        },
      );
    }
    void animate();
    return () => {
      disposed = true;
      stop();
      resize.disconnect();
      root.classList.remove("painted");
    };
  }, []);
  return (
    <section
      className="sciReel"
      ref={reel}
      aria-label="How an oral thin film works"
    >
      <div className="sciScreen wrap">
        <div className="sciWords">
          <p className="sciCaption">Inside the strip</p>
          {chapters.map(([name, line, end, body], i) => {
            const Heading = i === 0 ? "h1" : "h2";
            return (
              <div key={name} className="sciChapter">
                <Heading>
                  {line} <em>{end}</em>
                </Heading>
                <p>{body}</p>
              </div>
            );
          })}
        </div>
        <figure className="sciMacro" aria-hidden="true">
          <StripArt />
          <canvas width="900" height="690" />
          <figcaption>Illustration · Not to scale</figcaption>
        </figure>
        <div className="sciSteps" role="group" aria-label="Jump to a stage">
          {chapters.map(([name], i) => (
            <button key={name} onClick={() => jump.current(i)}>
              <em>0{i + 1}</em>
              {name}
            </button>
          ))}
          <a href="#pack">
            <ArrowDown size={17} /> See the ingredients
          </a>
        </div>
      </div>
    </section>
  );
}
