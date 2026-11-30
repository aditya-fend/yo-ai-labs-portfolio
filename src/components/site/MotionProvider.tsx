"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

type Variant = "up" | "scale" | "fade-left" | "fade-right" | "clip";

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

// Build a per-variant tween config. Every variant uses immediateRender: false
// so content stays visible until its ScrollTrigger fires — a missed trigger
// can never leave the page blank. clearProps onComplete hands transform back
// to CSS so hover lifts (scale, spotlight, etc.) keep working after reveal.
function revealConfig(el: HTMLElement, variant: Variant) {
  const base = {
    duration: 0.8,
    ease: "power2.out",
    immediateRender: false,
    onComplete: () => gsap.set(el, { clearProps: "transform,opacity" }),
  } as const;
  switch (variant) {
    case "scale":
      return { ...base, scale: 0.8, opacity: 0 };
    case "fade-left":
      return { ...base, x: -30, opacity: 0 };
    case "fade-right":
      return { ...base, x: 30, opacity: 0 };
    case "clip":
      return {
        ...base,
        scaleY: 0,
        opacity: 1,
        transformOrigin: "50% 0%",
      };
    case "up":
    default:
      return { ...base, y: 28, opacity: 0 };
  }
}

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
      // Individual block reveals with variants.
      gsap.utils.toArray<HTMLElement>("section > .wrap > *").forEach((el) => {
        if (el.matches("[data-stagger]")) return;
        if (el.getBoundingClientRect().top < window.innerHeight * 0.88) return;
        gsap.from(el, {
          ...revealConfig(el, (el.dataset.motionVariant as Variant) || "up"),
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      // Generic [data-reveal] blocks.
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        if (el.parentElement?.matches("[data-stagger]")) return;
        if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
        gsap.from(el, {
          ...revealConfig(el, (el.dataset.motionVariant as Variant) || "up"),
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      // Grid children stagger — one gesture per row.
      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
        const items = Array.from(group.children) as HTMLElement[];
        if (!items.length) return;
        if (items[0].getBoundingClientRect().top < window.innerHeight * 0.9)
          return;
        gsap.from(items, {
          y: 26,
          opacity: 0,
          duration: 0.7,
          stagger: 0.06,
          ease: "power2.out",
          immediateRender: false,
          onComplete: () => gsap.set(items, { clearProps: "transform,opacity" }),
          scrollTrigger: { trigger: group, start: "top 86%", once: true },
        });
      });

      // Ornament parallax. Transform only; scrub keeps it cheap.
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

      // Line-level text reveal (SplitText). clearProps frees CSS hover states.
      gsap.utils.toArray<HTMLElement>("h1, h2, .display, p.eyebrow").forEach(
        (el) => {
          if (el.querySelector("pre, code")) return;
          if (el.getBoundingClientRect().top < window.innerHeight * 0.9)
            return;
          const split = SplitText.create(el, {
            type: "lines",
            linesClass: "split-line",
            mask: "lines",
          });
          gsap.from(split.lines, {
            yPercent: 110,
            opacity: 0,
            duration: 0.9,
            stagger: 0.08,
            ease: "power3.out",
            immediateRender: false,
            onComplete: () =>
              gsap.set(split.lines, { clearProps: "transform,opacity" }),
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        },
      );

      // Intersection Observer reveal — opt-in via data-io, independent of
      // ScrollTrigger so the two never fight over the same element.
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target as HTMLElement;
            gsap.from(el, {
              ...revealConfig(
                el,
                (el.dataset.ioVariant as Variant) || "up",
              ),
            });
            io.unobserve(el);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -10% 0px" },
      );
      gsap.utils
        .toArray<HTMLElement>("[data-io]")
        .forEach((el) => io.observe(el));
    });

    ScrollTrigger.refresh();
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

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
