import type { gsap } from "gsap";
import type { createFilm } from "./film";

function filmRenderer(plane: HTMLElement) {
  const canvas = plane.querySelector("canvas")!;
  let film: ReturnType<typeof createFilm>;
  let disposed = false;
  const state = { progress: 0 };
  const draw = () => {
    if (film)
      film.draw(
        state.progress,
        state.progress * 6,
        "#ef8f17",
        Number(plane.dataset.layers),
      );
  };
  const lost = () => plane.classList.remove("hasFilm");
  let started = false;
  // Wait for the first chapter, before the sachet opens. The reel itself is
  // always visible on load and cannot serve as a lazy-loading boundary.
  const prepare = () => {
    if (started) return;
    started = true;
    void import("./film")
      .then(({ createFilm }) => {
        if (disposed) return;
        film = createFilm(canvas, true);
        if (!film) return;
        draw();
        plane.classList.add("hasFilm");
      })
      .catch(lost);
  };
  canvas.addEventListener("webglcontextlost", lost);
  const size = new ResizeObserver(draw);
  size.observe(canvas);
  return {
    state,
    draw,
    prepare,
    dispose() {
      disposed = true;

      size.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
      lost();
      film?.dispose();
    },
  };
}

export function companyMotion(g: typeof gsap, reel: HTMLElement) {
  const stage = reel.querySelector<HTMLElement>(".companyStage")!;
  const chapters = Array.from(
    stage.querySelectorAll<HTMLElement>(".dayChapter"),
  );
  const links = Array.from(
    stage.querySelectorAll<HTMLAnchorElement>(".dayPager a"),
  );
  const media = g.matchMedia();

  media.add("(min-height:560px) and (min-width:320px)", () => {
    reel.classList.add("inMotion");
    const film = filmRenderer(
      stage.querySelector<HTMLElement>(".emergingFilm")!,
    );
    const copy = chapters.map((c) =>
      c.querySelector<HTMLElement>(".dayReason")!,
    );
    const hero = stage.querySelector<HTMLElement>(".companyHero")!;
    const origin = stage.querySelector<HTMLElement>(".boxOrigin")!;
    const target = stage.querySelector<HTMLElement>(".cartonTarget")!;
    const pager = stage.querySelector<HTMLElement>(".dayPager")!;
    const stops = [1.08, 2.12, 3.32];
    const duration = 3.58;
    let active = -2;
    let focusTarget: number | undefined;
    const sync = (time: number) => {
      pager.style.setProperty(
        "--read",
        String(Math.min(1, Math.max(0, (time - 0.45) / (stops[2] - 0.45)))),
      );
      const current = time < 0.45 ? -1 : time < 1.57 ? 0 : time < 2.84 ? 1 : 2;
      if (current !== active) {
        active = current;
        if (current >= 0) film.prepare();
        hero.inert = current >= 0;
        pager.inert = current < 0;
        chapters.forEach((chapter, i) => {
          chapter.inert = i !== current;
          if (i === current) links[i].setAttribute("aria-current", "step");
          else links[i].removeAttribute("aria-current");
        });
      }
      if (
        current >= 0 &&
        focusTarget === current &&
        Math.abs(time - stops[current]) < 0.04
      ) {
        chapters[current].focus({ preventScroll: true });
        focusTarget = undefined;
      }
    };
    sync(0);
    const story = g.timeline({
      scrollTrigger: {
        trigger: reel,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.17,
        invalidateOnRefresh: true,
      },
      defaults: { ease: "power2.inOut" },
      onUpdate() {
        sync(this.time());
      },
    });

    // Measure the untransformed start and end marks on every viewport change.
    // The same row of cartons stays mounted from the first frame to the tear.
    story
      .to({}, { duration }, 0)
      .to(".companyLead", { autoAlpha: 0, yPercent: -65, duration: 0.44 }, 0)
      .to(
        ".purposeLink,.currentBox,.stripActions,.shotControls",
        { autoAlpha: 0, y: 25, duration: 0.3 },
        0,
      )
      .to(
        ".showcase",
        { "--sample-opacity": 0, "--sample-drop": "23%", duration: 0.25 },
        0,
      )
      .to(".studioPlinth", { yPercent: 38, scaleX: 1.18, duration: 0.56 }, 0)
      .to(".stageLight", { autoAlpha: 0, duration: 0.64 }, 0)
      .to(".dolly", { "--scatter": 1, duration: 0.55 }, 0)
      .to(
        ".dolly",
        {
          x: () =>
            target.getBoundingClientRect().left -
            origin.getBoundingClientRect().left,
          y: () =>
            target.getBoundingClientRect().top -
            origin.getBoundingClientRect().top,
          scale: () => target.offsetWidth / origin.offsetWidth,
          duration: 0.8,
        },
        0.08,
      )
      .to(
        ".dolly",
        {
          "--yaw": "-26deg",
          "--pitch": "-12deg",
          "--shine": "96%",
          duration: 0.54,
        },
        0.08,
      )
      .to(
        ".dolly",
        { "--yaw": "-12deg", "--pitch": "-6deg", duration: 0.42 },
        0.62,
      )
      .to(".dolly", { "--lid": "169deg", duration: 0.32 }, 0.51)
      .to(".dolly", { "--lift": "-49%", duration: 0.32 }, 0.72)
      .from(copy[0], { opacity: 0, y: 45, duration: 0.33 }, 0.57)
      .from(copy[0].children, { y: 20, stagger: 0.04, duration: 0.27 }, 0.62)
      .from(".chapterProduct", { autoAlpha: 0, y: -12, duration: 0.22 }, 0.54)
      .from(pager, { autoAlpha: 0, yPercent: 26, duration: 0.27 }, 0.58)
      .from(links, { y: 22, duration: 0.18, stagger: 0.06 }, 0.66)
      .to(copy[0], { opacity: 0.73, y: -14, duration: 0.16 }, 1.41)
      .to(
        ".dolly",
        {
          "--yaw": "0deg",
          "--pitch": "0deg",
          "--drop": "84%",
          "--lift": "-7%",
          duration: 0.39,
        },
        1.17,
      )
      .to(".boxShadow", { opacity: 0, duration: 0.2 }, 1.2)
      .to(".dolly", { "--box-opacity": 0, duration: 0.19 }, 1.22)
      .from(".sachetStudy", { autoAlpha: 0, duration: 0.035 }, 1.54)
      .set(".dolly", { autoAlpha: 0 }, 1.575)
      .from(
        ".sachetStudy",
        { rotation: 0, yPercent: 4.15, scale: 0.777, duration: 0.32 },
        1.57,
      )
      .from(
        ".cutSeal",
        { x: 0, y: 0, xPercent: 0, yPercent: 0, rotation: 0, duration: 0.32 },
        1.6,
      )
      .from(".emergingFilm", { yPercent: 24, duration: 0.29 }, 1.74)
      .to(
        film.state,
        { progress: 0.185, duration: 0.29, onUpdate: film.draw },
        1.74,
      )
      .from(copy[1].children, { y: 19, stagger: 0.035, duration: 0.22 }, 1.58)
      .to(
        ".cutSeal",
        {
          xPercent: -90,
          yPercent: 10,
          rotation: -54,
          autoAlpha: 0,
          duration: 0.21,
        },
        2.28,
      )
      .to(
        ".splitFoil",
        {
          yPercent: 72,
          xPercent: 10,
          rotation: -10,
          autoAlpha: 0,
          duration: 0.32,
        },
        2.28,
      )
      .to(".emergingFilm", { yPercent: 36, rotation: -9, duration: 0.29 }, 2.32)
      .to(
        film.state,
        { progress: 0.47, duration: 0.34, ease: "none", onUpdate: film.draw },
        2.29,
      )
      // Swap complete sentences at the chapter boundary. Scrubbing a mask
      // over two headings can leave halves of different sentences on screen.
      .to(copy[1], { opacity: 0.73, y: -14, duration: 0.16 }, 2.68)
      .to(
        film.state,
        {
          progress: 1,
          duration: 0.51,
          ease: "none",
          onUpdate: film.draw,
        },
        2.63,
      )
      .to(
        ".filmStandIn",
        { scale: 1.45, rotate: "-14deg", duration: 0.29 },
        2.35,
      )
      .to(
        ".filmStandIn",
        {
          scale: 0.77,
          clipPath: "inset(0% 0% 100% 0%)",
          opacity: 0,
          duration: 0.32,
        },
        2.66,
      )
      .to(".emergingFilm", { autoAlpha: 0, duration: 0.16 }, 2.99)
      .from(
        ".labelStudy img",
        {
          autoAlpha: 0,
          xPercent: -24,
          rotation: 9,
          scale: 0.92,
          duration: 0.32,
        },
        2.8,
      )
      .from(".packNotes", { autoAlpha: 0, x: -17, duration: 0.25 }, 2.98)
      .from(copy[2].children, { y: 15, stagger: 0.035, duration: 0.24 }, 2.84);

    const jump = (hash: string, smooth: boolean, focus: boolean) => {
      const i = chapters.findIndex((node) => "#" + node.id === hash);
      const trigger = story.scrollTrigger;
      if (i < 0 || !trigger) return;
      focusTarget = focus ? i : undefined;
      const top =
        trigger.start + (stops[i] / duration) * (trigger.end - trigger.start);
      if (Math.abs(scrollY - top) < 1) sync(story.time());
      window.scrollTo({ top, behavior: smooth ? "smooth" : "instant" });
    };
    const onClick = (event: MouseEvent) => {
      const a =
        event.target instanceof Element &&
        event.target.closest<HTMLAnchorElement>(".purposeLink,.dayPager a");
      if (
        !a ||
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      event.preventDefault();
      if (location.hash !== a.hash)
        history.replaceState(history.state, "", a.hash);
      jump(
        a.hash,
        true,
        event.detail === 0 || a.classList.contains("purposeLink"),
      );
    };
    const hashJump = () => jump(location.hash, false, false);
    reel.addEventListener("click", onClick);
    window.addEventListener("hashchange", hashJump);
    const frame = location.hash ? requestAnimationFrame(hashJump) : 0;
    return () => {
      cancelAnimationFrame(frame);
      film.dispose();
      hero.inert = pager.inert = false;
      pager.style.removeProperty("--read");
      reel.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", hashJump);
      chapters.forEach((chapter, i) => {
        chapter.inert = false;
        links[i].removeAttribute("aria-current");
      });
      reel.classList.remove("inMotion");
    };
  });

  g.from(".formulaHeading > *", {
    scrollTrigger: {
      trigger: ".formulaHeading",
      start: "top 98%",
      end: "top 68%",
      scrub: 0.22,
    },
    yPercent: 42,
    opacity: 0,
    stagger: 0.11,
  });
  g.utils.toArray<HTMLElement>(".boxPortrait").forEach((portrait, i) => {
    g.from(portrait, {
      scrollTrigger: {
        trigger: portrait.parentElement!,
        start: "top 97%",
        end: "center 72%",
        scrub: 0.18 + i * 0.055,
      },
      rotation: -11 - i * 2,
      scale: 0.88,
      yPercent: 24,
      ease: "power2.out",
    });
  });
  g.fromTo(
    ".stillLife a",
    { scale: 1.1, rotation: 4, yPercent: 7 },
    {
      yPercent: -2,
      scale: 1,
      rotation: 0,
      ease: "none",
      scrollTrigger: {
        trigger: ".stillLife",
        start: "top bottom",
        end: "bottom 35%",
        scrub: 0.35,
      },
    },
  );
  g.from(".formulaQuestions details", {
    scrollTrigger: {
      trigger: ".formulaQuestions",
      start: "top 98%",
      end: "top 72%",
      scrub: 0.2,
    },
    y: 18,
    opacity: 0.2,
    stagger: 0.12,
  });
  return () => media.revert();
}
