import type { gsap } from "gsap";

// Keep navigation, reading holds and the image wipes on the same time scale.
// Each new chapter comes fully into view just before its numbered stop.
export function companyMotion(g: typeof gsap, reel: HTMLElement) {
  const stage = reel.querySelector<HTMLElement>(".companyStage")!;
  const hero = stage.querySelector<HTMLElement>(".companyHero")!;
  const scene = hero.querySelector<HTMLElement>(".stripScene")!;
  const chapters = Array.from(
    stage.querySelectorAll<HTMLElement>(".dayChapter"),
  );
  const pager = stage.querySelector<HTMLElement>(".dayPager")!;
  const links = Array.from(pager.querySelectorAll("a"));
  // Reserve a separate opening beat so the train and each reading hold keep
  // their original scroll distance. The CSS adds the same 40svh to the reel.
  const opening = 0.4;
  const duration = chapters.length + 0.1;
  const media = g.matchMedia();

  media.add("(min-height: 560px) and (min-width: 320px)", () => {
    const first = chapters[0].querySelector<HTMLElement>(".dayFrame")!;
    reel.classList.add("inMotion");
    // Match the actual portrait, including its offset on small screens.
    const crop = () => {
      const top = first.offsetTop,
        left = first.offsetLeft;
      const bottom = stage.clientHeight - top - first.offsetHeight;
      const right = stage.clientWidth - left - first.offsetWidth;
      return `inset(${top}px ${right}px ${bottom}px ${left}px round ${getComputedStyle(first).borderRadius})`;
    };
    // Keep the engine in the frame as the landscape folds into a portrait.
    // Work in rendered pixels so portrait and ultrawide crops share a focal point.
    const landscape = hero.querySelector<HTMLImageElement>(".dawn img")!;
    const reframe = (axis: 0 | 1) => {
      const width = landscape.offsetWidth,
        height = landscape.offsetHeight;
      const ratio =
        Number(landscape.getAttribute("width")) /
        Number(landscape.getAttribute("height"));
      const extent = axis
        ? Math.max(height, width / ratio)
        : Math.max(width, height * ratio);
      const viewport = axis ? height : width;
      const offset = axis ? first.offsetTop : first.offsetLeft;
      const size = axis ? first.offsetHeight : first.offsetWidth;
      const position =
        parseFloat(
          getComputedStyle(landscape).objectPosition.split(" ")[axis],
        ) / 100;
      const engine =
        extent * (axis ? 0.59 : 0.7) + (viewport - extent) * position;
      return g.utils.clamp(
        offset + size - viewport,
        offset,
        offset + size * (axis ? 0.55 : 0.46) - engine,
      );
    };
    let current = -2;
    let packsVisible = true;
    let focusTarget: number | undefined;
    function update(this: gsap.core.Timeline) {
      // An image mask changes paint, but does not remove the box links from hit testing.
      const visible = this.time() < 0.24;
      if (visible !== packsVisible) {
        packsVisible = visible;
        scene.inert = !visible;
      }
      const time = this.time() - opening;
      const index = Math.min(Math.floor(time + 0.43) - 1, chapters.length - 1);
      if (current !== index) {
        current = index;
        pager.inert = index < 0;
        hero.inert = index >= 0;
        chapters.forEach((chapter, i) => {
          chapter.inert = i !== index;
          if (i === index) links[i].setAttribute("aria-current", "step");
          else links[i].removeAttribute("aria-current");
        });
      }
      if (
        focusTarget !== undefined &&
        Math.abs(time - (focusTarget + 1)) < 0.08
      ) {
        chapters[focusTarget].focus({ preventScroll: true });
        focusTarget = undefined;
      }
    }

    const story = g.timeline({
      defaults: { ease: "none" },
      onUpdate: update,
      scrollTrigger: {
        trigger: reel,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.18,
        invalidateOnRefresh: true,
      },
    });
    story
      .fromTo(
        ".dawn",
        { clipPath: "inset(0px 0px 0px 0px round 0px)" },
        { clipPath: crop, ease: "power2.inOut", duration: 0.59 },
        0,
      )
      .to(
        landscape,
        {
          x: () => reframe(0),
          y: () => reframe(1),
          duration: 0.59,
          ease: "power2.inOut",
        },
        0,
      )
      .to(
        ".sunSeal text",
        { rotation: 110, svgOrigin: "65 65", duration: 0.5 },
        0,
      )
      .to(".paperWash", { opacity: 0, duration: 0.19 }, 0.29)
      .to(".purposeLink, .sunSeal", { autoAlpha: 0, duration: 0.25 }, 0)
      .to(".companyLead", { yPercent: -21, autoAlpha: 0, duration: 0.31 }, 0)
      .set(hero, { visibility: "hidden" }, 0.89)
      .from(pager, { autoAlpha: 0, duration: 0.22 }, 0.65);
    chapters.forEach((chapter, i) => {
      const frame = chapter.querySelector(".dayFrame")!;
      const words = chapter.querySelectorAll(".dayByline, h2 > *");
      const copy = chapter.querySelector(".dayReason")!;
      const start = i + (i ? 0.33 : 0.48);
      const end = i + 0.87;
      g.set(words, { yPercent: 52, autoAlpha: 0 });
      story
        .fromTo(
          frame,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "power2.inOut",
            duration: end - start,
          },
          start,
        )
        .fromTo(
          frame.querySelector("img"),
          { scale: 1.15, yPercent: 5 },
          {
            scale: 1,
            yPercent: 0,
            duration: i === chapters.length - 1 ? duration - start : 1.25,
            ease: "power1.out",
          },
          start,
        )
        .to(
          words,
          {
            yPercent: 0,
            autoAlpha: 1,
            stagger: 0.052,
            duration: 0.26,
            ease: "power2.out",
          },
          i + 0.55,
        )
        .from(
          copy,
          { autoAlpha: 0, y: 32, duration: 0.29, ease: "power1.out" },
          i + 0.61,
        );
      if (i < chapters.length - 1) {
        story
          .to(
            words,
            {
              yPercent: -48,
              autoAlpha: 0,
              stagger: 0.04,
              duration: 0.2,
              ease: "power1.in",
            },
            i + 1.28,
          )
          .to(copy, { autoAlpha: 0, y: -24, duration: 0.23 }, i + 1.32)
          .set(frame, { visibility: "hidden" }, i + 1.89);
      }
    });
    story.shiftChildren(opening);
    story
      .fromTo(
        ".foilLight > div",
        { xPercent: -100, opacity: 1 },
        { xPercent: 100, duration: 0.29 },
        0,
      )
      .to(
        ".stripPainting",
        { yPercent: -3, scale: 1.06, duration: opening, ease: "power1.inOut" },
        0,
      )
      .to(
        ".stripScene",
        {
          ...(CSS.supports("mask-image", "linear-gradient(black, transparent)")
            ? { maskPosition: "100% 0%" }
            : { opacity: 0 }),
          duration: 0.3,
          ease: "sine.inOut",
        },
        0.1,
      )
      .set(".stripScene", { autoAlpha: 0 }, opening);
    update.call(story);

    const jump = (id: string, smooth: boolean, focus: boolean) => {
      const index = chapters.findIndex((node) => "#" + node.id === id);
      const trigger = story.scrollTrigger;
      if (index < 0 || !trigger) return;
      focusTarget = focus ? index : undefined;
      const top =
        trigger.start +
        ((opening + index + 1) / (opening + duration)) *
          (trigger.end - trigger.start);
      window.scrollTo({ top, behavior: smooth ? "smooth" : "instant" });
    };
    const onClick = (event: MouseEvent) => {
      const a =
        event.target instanceof Element &&
        event.target.closest<HTMLAnchorElement>("a[href^='#']");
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
      jump(
        a.hash,
        true,
        event.detail === 0 || a.classList.contains("purposeLink"),
      );
    };
    const hashJump = () => jump(location.hash, false, false);
    stage.addEventListener("click", onClick);
    window.addEventListener("hashchange", hashJump);
    if (location.hash) hashJump();

    return () => {
      stage.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", hashJump);
      hero.inert = scene.inert = pager.inert = false;
      chapters.forEach((chapter, i) => {
        chapter.inert = false;
        links[i].removeAttribute("aria-current");
      });
      reel.classList.remove("inMotion");
    };
  });

  const city = g.timeline({
    scrollTrigger: {
      trigger: ".companyClose",
      start: "top bottom",
      end: "bottom 82%",
      scrub: 0.25,
    },
    defaults: { ease: "none" },
  });
  city
    .from(
      ".cityView",
      { scale: 0.85, yPercent: 12, duration: 0.72, ease: "power1.out" },
      0,
    )
    .from(
      ".companyClose h2 > *",
      {
        xPercent: (i) => (i ? 15 : -15),
        yPercent: 60,
        autoAlpha: 0,
        duration: 0.32,
        stagger: 0.07,
        ease: "power2.out",
      },
      0.35,
    )
    .from(".companyClose .btn", { y: 28, duration: 0.27 }, 0.71);
  // Anchor the little movements to the painted skyline. Its share of the
  // closing section changes considerably between a phone and a large screen.
  g.timeline({
    scrollTrigger: {
      trigger: ".coastArt",
      start: "center bottom",
      end: "center top",
      scrub: 0.22,
    },
    defaults: { ease: "none" },
  })
    .fromTo(
      ".towerMinute",
      { attr: { transform: "rotate(0)" } },
      { attr: { transform: "rotate(360)" }, duration: 0.8 },
      0.08,
    )
    .fromTo(
      ".towerHour",
      { attr: { transform: "rotate(0)" } },
      { attr: { transform: "rotate(30)" }, duration: 0.8 },
      0.08,
    )
    .to(
      ".windowLight rect",
      {
        opacity: 0.92,
        duration: 0.12,
        stagger: { each: 0.032, repeat: 1, yoyo: true },
        ease: "sine.inOut",
      },
      0.08,
    )
    .fromTo(
      ".seaLight path",
      { opacity: 0, x: -8 },
      {
        opacity: 0.78,
        x: 8,
        duration: 0.095,
        stagger: { each: 0.072, repeat: 5, yoyo: true },
        ease: "sine.inOut",
      },
      0.12,
    )
    .fromTo(
      ".seabirds",
      { x: 655, y: 172 },
      { x: 1005, y: 100, duration: 1 },
      0,
    )
    .to(
      ".wings",
      {
        scaleY: -0.62,
        transformOrigin: "50% 100%",
        duration: 0.09,
        stagger: { each: 0.018, repeat: 9, yoyo: true },
        ease: "sine.inOut",
      },
      0,
    );
  return () => media.revert();
}
