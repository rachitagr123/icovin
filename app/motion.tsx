"use client";
import { returnNav } from "./return-nav";
import { companyMotion } from "./company-motion";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
const experienceAnchors = [
  "#products",
  "#dissolve",
  "#how",
  "#label",
  "#pair-title",
  "#instruction0",
  "#instruction1",
  "#instruction2",
];
export function Motion() {
  const path = usePathname();
  useEffect(returnNav, [path]);
  useEffect(() => {
    // Cross-document fragment scrolling can race font loading and the initial
    // ScrollTrigger refresh. Align once unless the visitor takes over.
    const anchor =
      (["#label", "#inside", "#formulas", "#pack"].includes(location.hash) ||
        (path.startsWith("/experience") &&
          experienceAnchors.includes(location.hash))) &&
      document.getElementById(location.hash.slice(1));
    const followFragment = () => {
      // Preserve bookmarks to the original landing page.
      if (path === "/" && experienceAnchors.includes(location.hash)) {
        location.replace("/experience/" + location.search + location.hash);
        return;
      }

      const target = document.getElementById(location.hash.slice(1));
      if (
        target instanceof HTMLDetailsElement &&
        target.closest(".questions")
      ) {
        target.open = true;
        target.querySelector("summary")?.focus({ preventScroll: true });
        target.scrollIntoView({ behavior: "instant" });
      }
    };
    // Fragment jumps have their own focus and scroll updates. Let the browser
    // land directly instead of crossfading a snapshot at the wrong scroll offset.
    const onPageSwap = (event: PageSwapEvent) => {
      const target = event.activation?.entry.url;
      const transition = event.viewTransition;
      if (!transition || !target || !new URL(target).hash) return;
      // Skipping before the snapshot rejects ready in WebKit.
      transition.ready.catch((error) => {
        if (error.name !== "AbortError") throw error;
      });
      transition.skipTransition();
    };
    window.addEventListener("pageswap", onPageSwap);
    followFragment();
    window.addEventListener("hashchange", followFragment);
    if (
      anchor &&
      performance
        .getEntriesByType("navigation")
        .some(
          (entry) => (entry as PerformanceNavigationTiming).type === "navigate",
        )
    ) {
      let cancelled = false;
      const cancel = () => {
        cancelled = true;
      };
      const events = ["pointerdown", "wheel", "keydown"];
      for (const event of events)
        window.addEventListener(event, cancel, { once: true });
      document.fonts.ready.then(() =>
        requestAnimationFrame(() => {
          if (
            !cancelled &&
            anchor.isConnected &&
            location.hash === "#" + anchor.id
          )
            anchor.scrollIntoView({ behavior: "instant" });
          for (const event of events) window.removeEventListener(event, cancel);
        }),
      );
    }
    let quit = false,
      cleanup = () => {};
    async function start() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (quit) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      cleanup = () => mm.revert();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const $ = (s: string) => document.querySelector<HTMLElement>(s);
        const stops: Array<() => void> = [];
        const relayout = () => ScrollTrigger.refresh();
        document.addEventListener("toggle", relayout, true);
        stops.push(() =>
          document.removeEventListener("toggle", relayout, true),
        );
        let disposed = false;
        const reel = $(".companyReel");
        if (reel) stops.push(companyMotion(gsap, reel));
        const gallery = $(".panoramaScenes");
        if (gallery) {
          // A shared progress value also reaches tiles added by the filters.
          gsap.fromTo(
            gallery,
            { "--drift": 0 },
            {
              "--drift": 1,
              ease: "none",
              scrollTrigger: {
                trigger: gallery,
                start: "top center",
                end: "bottom top",
                scrub: 0.24,
              },
            },
          );
          const observer = new ResizeObserver(relayout);
          observer.observe(gallery);
          stops.push(() => observer.disconnect());
        }
        const home = $(".opening");
        const rig = $(".rig");
        const tilt = $(".tilt");
        const state = { tear: 0, progress: 0 };
        let timeline: gsap.core.Timeline | undefined;
        if (rig && tilt) {
          const turnX = gsap.quickTo(tilt, "rotationX", {
            duration: 0.92,
            ease: "power3.out",
          });
          const turnY = gsap.quickTo(tilt, "rotationY", {
            duration: 0.92,
            ease: "power3.out",
          });
          const point = (e: PointerEvent) => {
            if (e.pointerType !== "mouse" || scrollY > innerHeight) return;
            turnX(6 - (12 * e.clientY) / innerHeight);
            turnY((home ? -11 : -17) + (16 * e.clientX) / innerWidth);
          };
          window.addEventListener("pointermove", point, { passive: true });
          stops.push(() => window.removeEventListener("pointermove", point));
          const initFoil = async () => {
            const { createFoil } = await import("./foil");
            if (disposed) return;
            const canvas = rig.querySelector<HTMLCanvasElement>(".foilCanvas")!;
            const texture = rig.querySelector<HTMLImageElement>("img.lower")!;
            const foil = createFoil(canvas);
            if (!foil) return;
            let time = -Infinity,
              position = -1,
              failed = false;
            const draw = (seconds: number) => {
              const progress = timeline?.progress() ?? 0;
              if (
                failed ||
                document.hidden ||
                progress > 0.46 ||
                (!home && scrollY > rig.parentElement!.offsetHeight)
              )
                return;
              if (seconds - time < 1 / 30 && position === state.tear) return;
              if (!texture.complete || !texture.naturalWidth) return;
              time = seconds;
              position = state.tear;
              foil.draw(
                texture,
                position,
                seconds,
                Number(gsap.getProperty(tilt, "rotationX")),
                Number(gsap.getProperty(tilt, "rotationY")),
              );
              rig.classList.add("foilReady");
            };
            const lost = () => {
              failed = true;
              rig.classList.remove("foilReady");
            };
            canvas.addEventListener("webglcontextlost", lost);
            gsap.ticker.add(draw);
            stops.push(() => {
              gsap.ticker.remove(draw);
              canvas.removeEventListener("webglcontextlost", lost);
              lost();
              foil.dispose();
            });
          };
          requestAnimationFrame(() => {
            if (!disposed && rig.querySelector(".foilCanvas")) void initFoil();
          });
        }
        if (home && rig) {
          const plate = $(".screen")!,
            copy = $(".statement")!,
            bar = $(".heroBar")!,
            bypass = $(".bypass")!;
          const canvas = $(".filmCanvas") as HTMLCanvasElement;
          const syncFocus = () => {
            const progress = timeline?.progress() ?? 0;
            copy.inert = progress >= 0.12;
            bar.inert = progress >= 0.09;
            rig.inert = progress >= 0.125;
            bypass.inert = progress < 0.195 || progress > 0.976;
          };
          timeline = gsap.timeline({
            defaults: { ease: "none" },
            onUpdate: syncFocus,
            scrollTrigger: {
              trigger: home,
              start: () =>
                "top+=" +
                Math.max(0, plate.offsetHeight - innerHeight) +
                " top",
              end: "bottom bottom",
              scrub: 0.18,
              invalidateOnRefresh: true,
            },
          });
          const tl = timeline;
          gsap.set(rig, { xPercent: -50, yPercent: -50, x: 0, y: 0 });
          // Place the film behind the top seam. The tall mobile viewport leaves
          // a larger distance between the centre of the frame and the crimp.
          const releasePoint = () =>
            -1 +
            Math.max(
              0,
              (1 - rig.clientHeight / plate.clientHeight / 0.69) * 19,
            );
          tl.to(".statement", { y: -56, autoAlpha: 0, duration: 0.12 }, 0)
            .to(".heroBar", { autoAlpha: 0, duration: 0.09 }, 0)
            .to(
              ".landscape",
              {
                scale: 1.24,
                xPercent: -8,
                yPercent: -3,
                duration: 0.245,
                ease: "power1.inOut",
              },
              0,
            )
            .to(
              ".landscape, .emberField",
              { opacity: 0, duration: 0.173 },
              0.092,
            )
            .to(".waterside", { opacity: 0, duration: 0.105 }, 0)
            .to(".secondAct", { opacity: 1, duration: 0.15 }, 0.104)
            .to(
              rig,
              {
                left: "50%",
                top: "63%",
                scale: 0.96,
                duration: 0.175,
                ease: "power2.inOut",
              },
              0,
            )
            .to(
              ".swing",
              { rotation: 0, duration: 0.181, ease: "sine.inOut" },
              0,
            )
            .to(state, { tear: 1, duration: 0.165, ease: "power1.inOut" }, 0.16)
            .to(
              ".screen",
              {
                "--capTurn": "24deg",
                "--capRise": "-32%",
                "--capSide": "38%",
                duration: 0.13,
                ease: "power2.in",
              },
              0.17,
            )
            .to(".screen", { "--capOpacity": 0, duration: 0.05 }, 0.259)
            .to(
              rig,
              { y: 9, rotation: 1.2, duration: 0.055, ease: "power1.in" },
              0.214,
            )
            .to(
              rig,
              {
                y: 0,
                rotation: 0,
                top: "132%",
                scale: 0.71,
                duration: 0.149,
                ease: "power2.inOut",
              },
              0.278,
            )
            .fromTo(
              ".secondAct > *",
              { yPercent: releasePoint, scale: 0.5, opacity: 0 },
              { opacity: 1, duration: 0.009 },
              0.284,
            )
            .to(
              ".secondAct > *",
              { yPercent: -17, duration: 0.071, ease: "power1.out" },
              0.285,
            )
            // Wait until the lower corners clear the single-strip sachet.
            .to(
              ".secondAct > *",
              { scale: 1, duration: 0.064, ease: "power1.inOut" },
              0.314,
            )
            .to(
              ".secondAct > *",
              { yPercent: 0, duration: 0.095, ease: "sine.inOut" },
              0.356,
            )
            .to(".bypass", { autoAlpha: 1, duration: 0.05 }, 0.154)
            .to(
              ".passage",
              { opacity: 1, yPercent: 12, duration: 0.067 },
              0.346,
            )
            .to(
              ".passage",
              { opacity: 0, yPercent: -32, duration: 0.055 },
              0.59,
            )
            .to(
              state,
              { progress: 0.27, duration: 0.16, ease: "sine.inOut" },
              0.29,
            )
            .to(
              state,
              { progress: 0.46, duration: 0.105, ease: "sine.inOut" },
              0.45,
            )
            .to(state, { progress: 0.53, duration: 0.048 }, 0.555)
            .to(
              state,
              { progress: 0.812, duration: 0.154, ease: "sine.inOut" },
              0.603,
            )
            .to(state, { progress: 0.85, duration: 0.118 }, 0.757)
            .to(
              state,
              { progress: 1, duration: 0.125, ease: "sine.inOut" },
              0.875,
            )
            .fromTo(
              ".vanish",
              { scale: 0.89, opacity: 0 },
              { scale: 1, opacity: 1, duration: 0.094 },
              0.715,
            )
            .to(".vanish", { yPercent: -9, duration: 0.11 }, 0.89)
            .to(".bypass", { autoAlpha: 0, duration: 0.05 }, 0.935)
            .to(
              ".filmFallback",
              { opacity: 0, scale: 1.25, duration: 0.165 },
              0.595,
            );
          syncFocus();
          // Load only the shader when the motion preference permits it.
          const startFilm = async () => {
            const { createFilm } = await import("./film");
            if (disposed) return;
            const film = createFilm(canvas);
            if (!film) {
              plate.classList.add("usePoster");
              return;
            }
            let last = -1,
              drawnAt = -1,
              prevIndex = -1,
              prevW = 0,
              prevH = 0,
              failed = false;
            plate.classList.add("webgl");
            const draw = (time: number) => {
              const value = tl.progress();
              if (failed || document.hidden || value < 0.28) return;
              const index = Number(home.dataset.index);
              if (
                value === last &&
                index === prevIndex &&
                canvas.clientWidth === prevW &&
                canvas.clientHeight === prevH &&
                (value === 1 || time - drawnAt < 1 / 30)
              )
                return;
              film.draw(state.progress, time, undefined, index);
              last = value;
              drawnAt = time;
              prevIndex = index;
              prevW = canvas.clientWidth;
              prevH = canvas.clientHeight;
            };
            const lost = () => {
              failed = true;
              plate.classList.remove("webgl");
              if (!disposed) plate.classList.add("usePoster");
            };
            canvas.addEventListener("webglcontextlost", lost);
            gsap.ticker.add(draw);
            stops.push(() => {
              gsap.ticker.remove(draw);
              canvas.removeEventListener("webglcontextlost", lost);
              lost();
              film.dispose();
            });
          };
          requestAnimationFrame(() => {
            if (!disposed) void startFilm();
          });
          const change = new MutationObserver(() => {
            if (tl.progress() > 0.14) return;
            gsap.fromTo(
              ".rig .sachet",
              { rotationY: 54, xPercent: 11, opacity: 0.24 },
              {
                rotationY: 0,
                xPercent: 0,
                opacity: 1,
                duration: 0.83,
                ease: "power3.out",
                overwrite: true,
                clearProps: "transform,opacity",
              },
            );
          });
          change.observe(home, {
            attributes: true,
            attributeFilter: ["data-slug"],
          });
          stops.push(() => {
            change.disconnect();
            copy.inert = rig.inert = bar.inert = bypass.inert = false;
          });
        }
        const display = $(".collection");
        if (display) {
          const controls = {
            scrollTrigger: {
              trigger: ".spread",
              start: "top 109%",
              end: "center 59%",
              scrub: 0.23,
              invalidateOnRefresh: true,
            },
          };
          gsap.from(".sample", {
            yPercent: 15,
            rotationY: (i, node) =>
              parseInt(node.parentElement.style.getPropertyValue("--slot")) *
              -31,
            rotationZ: -8,
            scale: 0.58,
            x: (i, node) =>
              -parseInt(node.parentElement.style.getPropertyValue("--slot")) *
              node.clientWidth *
              0.35,
            ...controls,
          });
          gsap.from(".productIndex .seal", {
            y: 15,
            scale: 0.65,
            rotation: -32,
            stagger: 0.08,
            scrollTrigger: {
              trigger: ".productIndex",
              start: "top bottom",
              end: "center 84%",
              scrub: 0.2,
            },
          });
          gsap.to(".filaments", {
            opacity: 0,
            scrollTrigger: {
              trigger: ".collection",
              start: "top 55%",
              end: "top 18%",
              scrub: true,
            },
          });
        }
        if ($(".ritual") && innerHeight > 695) {
          const choose = (i: number) =>
            $(".ritualScreen")!.dispatchEvent(
              new CustomEvent("stage", { detail: i }),
            );
          let previous = -1;
          ScrollTrigger.create({
            trigger: ".ritual",
            start: "top top",
            end: "bottom bottom",
            onUpdate: (s) => {
              const index = s.progress < 0.31 ? 0 : s.progress < 0.7 ? 1 : 2;
              if (index !== previous) {
                previous = index;
                choose(index);
              }
            },
          });
          gsap.from(".macro", {
            opacity: 0.2,
            scale: 0.91,
            scrollTrigger: {
              trigger: ".ritual",
              start: "top 93%",
              end: "top 8%",
              scrub: 0.3,
            },
          });
          gsap.fromTo(
            ".macro .shot img,.macro .stepStage",
            { yPercent: -4 },
            {
              yPercent: 4,
              scrollTrigger: {
                trigger: ".ritual",
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        }
        if ($(".pairStudy")) {
          const intro = gsap.timeline({
            scrollTrigger: {
              trigger: ".pairStudy",
              start: "top 93%",
              end: "center 57%",
              scrub: 0.28,
            },
          });
          intro
            .from(".pairStudy h2", {
              yPercent: 40,
              opacity: 0.24,
              duration: 0.45,
            })
            .from(
              ".pairMotion",
              {
                xPercent: (i) => (i ? 60 : -60),
                rotation: (i) => (i ? 24 : -24),
                yPercent: 20,
                scale: 1.14,
                duration: 1,
              },
              "<",
            )
            .from(
              ".pairText",
              { opacity: 0.15, y: 36, stagger: 0.1, duration: 0.5 },
              0.35,
            );
        }
        const detail = $(".productTop");
        if (detail) {
          const angle = parseFloat(
            getComputedStyle(detail).getPropertyValue("--angle"),
          );
          // Keep each edition's opening angle, then unfold along its own axis.
          const flight = detail.closest(".snooz")
            ? { rotation: angle * 2, yPercent: 32, scale: 1.24 }
            : detail.closest(".visionz")
              ? { rotation: 0, rotationY: -32, yPercent: 20, scale: 1.42 }
              : detail.closest(".sparkz")
                ? { rotation: 24, rotationX: -16, yPercent: 38, scale: 1.16 }
                : detail.closest(".wingz")
                  ? { rotation: -16, rotationY: 26, yPercent: 28, scale: 1.3 }
                  : {
                      rotation: -33,
                      rotationX: 18,
                      yPercent: 38,
                      xPercent: -12,
                      scale: 1.25,
                    };
          const scene = gsap.timeline({
            scrollTrigger: {
              trigger: ".productTop",
              start: "top top",
              end: "bottom top",
              scrub: 0.3,
            },
          });
          scene
            .to(".swing", flight, 0)
            .to(".copy", { yPercent: -26, opacity: 0 }, 0)
            .to(
              ".world",
              { rotation: -angle * 1.9, scale: 1.42, opacity: 0 },
              0,
            );
          scene.to(
            ".looseStrip",
            {
              xPercent: -18,
              rotationY: -23,
              rotationZ: 11,
              yPercent: -90,
              scale: 1.14,
            },
            0,
          );
          // Let the tilted pack recede before it reaches the lower scene boundary.
          scene.to(
            ".productTop .rig",
            { opacity: 0, ease: "sine.inOut", duration: 0.18 },
            0.16,
          );
          gsap.from(".stratum", {
            "--lift": 0,
            "--lean": "-9deg",
            opacity: 0.35,
            stagger: 0.11,
            scrollTrigger: {
              trigger: ".layerFigure",
              start: "top 96%",
              end: "center 59%",
              scrub: 0.24,
            },
          });
          gsap.from(".layerStage", {
            "--pitch": "83deg",
            "--turn": "-5deg",
            scrollTrigger: {
              trigger: ".layerFigure",
              start: "top bottom",
              end: "center 44%",
              scrub: 0.26,
            },
          });
          // A single-result filter ends with a collection link instead of a next carton.
          if ($(".nextProduct img"))
            gsap.from(".nextProduct img", {
              rotation: -23,
              yPercent: 60,
              scrollTrigger: {
                trigger: ".nextProduct",
                start: "top bottom",
                end: "bottom 80%",
                scrub: true,
              },
            });
        }
        if ($(".brandStory")) {
          gsap.to(".tableScene", {
            opacity: 0,
            scrollTrigger: {
              trigger: ".brandStory",
              start: "center top",
              end: "bottom 16%",
              scrub: 0.18,
            },
          });
          const tableScroll = {
            trigger: ".brandStory",
            start: "top top",
            end: "bottom top",
            scrub: 0.22,
          };
          gsap.to(".fieldBook", {
            rotation: 6,
            yPercent: 6,
            ease: "none",
            scrollTrigger: { ...tableScroll },
          });
          gsap.to(".chai", {
            xPercent: 12,
            yPercent: -14,
            rotation: 15,
            ease: "none",
            scrollTrigger: { ...tableScroll },
          });
          gsap.to(".deskPack", {
            xPercent: -24,
            yPercent: -29,
            rotation: -14,
            ease: "none",
            scrollTrigger: { ...tableScroll },
          });
          gsap.from(".firstIdea p", {
            y: 26,
            opacity: 0.38,
            stagger: 0.15,
            scrollTrigger: {
              trigger: ".firstIdea",
              start: "top 95%",
              end: "center 64%",
              scrub: 0.22,
            },
          });
          gsap.from(".companyRecord .letterClose > *, .guideInvitation > *", {
            y: 22,
            opacity: 0.45,
            stagger: 0.07,
            scrollTrigger: {
              trigger: ".companyRecord",
              start: "top 95%",
              end: "center 72%",
              scrub: 0.22,
            },
          });
          gsap.from(".brandStory .narrativeWords > *", {
            opacity: 0,
            y: 24,
            duration: 0.75,
            stagger: 0.09,
            ease: "power2.out",
          });
          gsap.from(".paperLayer", {
            xPercent: 0,
            rotation: 0,
            yPercent: 48,
            scale: 0.9,
            stagger: 0.04,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".principles",
              start: "top 93%",
              end: "center 62%",
              scrub: 0.31,
            },
          });
          gsap.from(".principleCopy details", {
            x: "2.5vw",
            y: 12,
            opacity: 0.3,
            stagger: 0.12,
            scrollTrigger: {
              trigger: ".principleCopy",
              start: "top 93%",
              end: "center 74%",
              scrub: 0.28,
            },
          });
        }
        if ($(".intro"))
          gsap.to(".intro figure", {
            yPercent: 24,
            rotation: 7,
            scrollTrigger: {
              trigger: ".intro",
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        for (const selector of [
          ".indexList details",
          ".reading details",
          ".reading section",
          ".label dl>div",
        ]) {
          const nodes = gsap.utils
            .toArray<HTMLElement>(selector)
            .filter((n) => !n.closest("details:not([open]) .label"));
          if (nodes.length)
            gsap.from(nodes, {
              y: 22,
              stagger: 0.12,
              scrollTrigger: {
                trigger: nodes[0],
                start: "top 95%",
                end: "bottom 53%",
                scrub: true,
              },
            });
        }
        gsap.fromTo(
          ".satin",
          { yPercent: -10 },
          {
            yPercent: 10,
            scrollTrigger: {
              trigger: "footer",
              start: "top bottom",
              end: "bottom bottom",
              scrub: true,
            },
          },
        );
        if (!$("#enquiry")) {
          gsap.from(".loop path", {
            strokeDasharray: 1800,
            strokeDashoffset: 1800,
            stagger: 0.017,
            scrollTrigger: {
              trigger: "footer",
              start: "top 107%",
              end: "bottom bottom",
              scrub: 0.34,
            },
          });
          gsap.from(".invitation", {
            yPercent: 45,
            clipPath: "inset(0 0 80% 0)",
            scrollTrigger: {
              trigger: "footer",
              start: "top 98%",
              end: "top 62%",
              scrub: 0.25,
            },
          });
        }
        return () => {
          disposed = true;
          stops.forEach((fn) => fn());
        };
      });
    }
    // Reduced-motion visits can read the static HTML without animation bundles.
    const preference = window.matchMedia(
      "(prefers-reduced-motion: no-preference)",
    );
    const enable = () => {
      if (!preference.matches) return;
      preference.removeEventListener("change", enable);
      void start();
    };
    preference.addEventListener("change", enable);
    enable();
    return () => {
      preference.removeEventListener("change", enable);
      window.removeEventListener("hashchange", followFragment);
      window.removeEventListener("pageswap", onPageSwap);
      quit = true;
      cleanup();
    };
  }, [path]);
  return null;
}
