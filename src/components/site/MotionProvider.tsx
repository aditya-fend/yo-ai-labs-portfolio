"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

type Variant =
  | "up"
  | "down"
  | "scale"
  | "fade-left"
  | "fade-right"
  | "clip"
  | "tilt"
  | "skew"
  | "blur"
  | "flip";

// Elemen yang sudah pernah di-reveal sepenuhnya tidak usah di-obs ulang.
const revealed = new WeakSet<HTMLElement>();

function alreadyRevealed(el: HTMLElement) {
  return revealed.has(el);
}

function markRevealed(el: HTMLElement) {
  revealed.add(el);
}

// Pointer spotlight: one listener, CSS vars only. Cards do the painting.
const onPointer = (event: PointerEvent) => {
  const spot = (event.target as HTMLElement | null)?.closest<HTMLElement>(
    "[data-spotlight]",
  );
  if (!spot) return;
  const rect = spot.getBoundingClientRect();
  spot.style.setProperty("--px", `${event.clientX - rect.left}px`);
  spot.style.setProperty("--py", `${event.clientY - rect.top}px`);
};

// Start state applied with gsap.set() the moment an element enters the
// viewport. Each variant is a different gesture, not a different distance.
type Start = gsap.TweenVars;

const REST: Start = {
  x: 0,
  y: 0,
  scale: 1,
  scaleY: 1,
  rotation: 0,
  rotationX: 0,
  skewX: 0,
  autoAlpha: 1,
  filter: "blur(0px)",
};

function startState(variant: Variant): Start {
  switch (variant) {
    case "scale":
      return { scale: 0.82, autoAlpha: 0 };
    case "fade-left":
      return { x: -48, autoAlpha: 0 };
    case "fade-right":
      return { x: 48, autoAlpha: 0 };
    case "down":
      return { y: -36, autoAlpha: 0 };
    case "clip":
      return { scaleY: 0, transformOrigin: "50% 0%" };
    case "tilt":
      return { rotation: -6, y: 24, autoAlpha: 0, transformOrigin: "0% 100%" };
    case "skew":
      return { skewX: 8, x: -24, autoAlpha: 0 };
    case "blur":
      return { filter: "blur(12px)", y: 16, autoAlpha: 0 };
    case "flip":
      return { rotationX: -75, transformOrigin: "50% 100%", autoAlpha: 0 };
    case "up":
    default:
      return { y: 32, autoAlpha: 0 };
  }
}

function restFor(from: Start): Start {
  const rest: Start = {};
  for (const key of Object.keys(from)) {
    if (key === "transformOrigin") continue;
    rest[key] = REST[key];
  }
  return rest;
}

const ROTATION: Variant[] = [
  "up",
  "fade-left",
  "scale",
  "tilt",
  "fade-right",
  "skew",
  "clip",
  "blur",
  "flip",
  "down",
];

function variantFor(el: HTMLElement, index: number): Variant {
  const named = el.dataset.motionVariant as Variant | undefined;
  if (named && ROTATION.includes(named)) return named;
  return ROTATION[index % ROTATION.length];
}

// One entrance tween per element. Stored so scroll updates can overwrite it
// cleanly without stacking.
const entranceTween = new WeakMap<HTMLElement, gsap.core.Tween>();

export function MotionProvider() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    document.documentElement.classList.add("gsap-motion");
    document.documentElement.style.scrollBehavior = "auto";
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("pointermove", onPointer, { passive: true });

    const ctx = gsap.context(() => {
      const blocks = gsap.utils.toArray<HTMLElement>(
        "main section > .wrap > *, [data-reveal], [data-io]",
      );
      const seen = new Set<HTMLElement>();
      const entrances: HTMLElement[] = [];
      blocks.forEach((el) => {
        if (seen.has(el) || alreadyRevealed(el)) return;
        if (el.parentElement && seen.has(el.parentElement)) return;
        seen.add(el);
        entrances.push(el);
      });

      // opacity 0 saat belum terlihat; naik sesuai rasio intersect, turun kembali
      // saat keluar layar — transparan, tidak ada flash satu kali.
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const el = entry.target as HTMLElement;
            if (!entrances.includes(el)) return;
            if (alreadyRevealed(el)) return;

            const index = entrances.indexOf(el);
            const variant = variantFor(el, index);
            const from = startState(variant);
            gsap.set(el, from);

            const ratio = entry.intersectionRatio;
            const targetOpacity = ratio > 0 ? 1 : 0;
            const targetY = ratio > 0 ? 0 : from.y ?? 32;

            const prev = entranceTween.get(el);
            if (prev) prev.kill();

            const tween = gsap.to(el, {
              autoAlpha: targetOpacity,
              y: targetY,
              ...(variant === "scale" ? { scale: targetOpacity } : {}),
              ...(variant === "blur"
                ? { filter: targetOpacity > 0 ? "blur(0px)" : "blur(12px)" }
                : {}),
              duration: 0.45,
              ease: "power2.out",
              overwrite: true,
              onComplete: () => {
                if (targetOpacity > 0) {
                  gsap.set(el, {
                    clearProps: "transform,opacity,visibility,filter",
                  });
                  markRevealed(el);
                }
                entranceTween.delete(el);
              },
            });
            entranceTween.set(el, tween);
          });
        },
        { threshold: [0, 0.12], rootMargin: "0px 0px -8% 0px" },
      );
      entrances.forEach((el) => io.observe(el));

      // Grid children stagger — each child enters individually with its own
      // fade-up tied to its own visibility.
      const groups = gsap.utils.toArray<HTMLElement>("[data-stagger]");
      const groupIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const group = entry.target as HTMLElement;
            const items = Array.from(group.children) as HTMLElement[];
            items.forEach((item, i) => {
              if (alreadyRevealed(item)) return;
              const prev = entranceTween.get(item);
              if (prev) prev.kill();
              const tween = gsap.to(item, {
                y: entry.intersectionRatio > 0 ? 0 : 24,
                autoAlpha: entry.intersectionRatio > 0 ? 1 : 0,
                duration: 0.45,
                delay: i * 0.05,
                ease: "power2.out",
                overwrite: true,
                onComplete: () => {
                  if (entry.intersectionRatio > 0) {
                    gsap.set(item, {
                      clearProps: "transform,opacity,visibility",
                    });
                    markRevealed(item);
                  }
                  entranceTween.delete(item);
                },
              });
              entranceTween.set(item, tween);
            });
          });
        },
        { threshold: [0, 0.1], rootMargin: "0px 0px -8% 0px" },
      );
      groups.forEach((group) => groupIo.observe(group));

      // Ornament parallax stays scroll-linked. Transform only; scrub keeps it cheap.
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const depth = Number(el.dataset.parallax) || 5;
        gsap.fromTo(
          el,
          { yPercent: depth },
          {
            yPercent: -depth,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          },
        );
      });

      // Line-level text reveal (SplitText), tied to heading visibility.
      const headings = gsap.utils
        .toArray<HTMLElement>("h1, h2, .display, p.eyebrow")
        .filter((el) => !el.querySelector("pre, code"));
      const headingIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const el = entry.target as HTMLElement;
            if (!headings.includes(el)) return;
            if (alreadyRevealed(el)) return;
            if (entry.intersectionRatio <= 0) return;

            const split = SplitText.create(el, {
              type: "lines",
              linesClass: "split-line",
              mask: "lines",
            });
            gsap.set(split.lines, { yPercent: 110, autoAlpha: 0 });
            gsap.to(split.lines, {
              yPercent: 0,
              autoAlpha: 1,
              duration: 0.9,
              stagger: 0.08,
              ease: "power3.out",
              onComplete: () => {
                gsap.set(split.lines, {
                  clearProps: "transform,opacity,visibility",
                });
                markRevealed(el);
              },
            });
          });
        },
        { threshold: [0, 0.2], rootMargin: "0px 0px -6% 0px" },
      );
      headings.forEach((el) => headingIo.observe(el));

      ScrollTrigger.refresh();
      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      return () => {
        io.disconnect();
        groupIo.disconnect();
        headingIo.disconnect();
      };
    });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      lenis.off("scroll", onScroll);
      lenis.destroy();
      ctx.revert();
      document.documentElement.style.scrollBehavior = "";
      document.documentElement.classList.remove("gsap-motion");
    };
  }, []);

  return null;
}
