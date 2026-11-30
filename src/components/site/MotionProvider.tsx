"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

// Lenis drives scroll, ScrollTrigger reads it. One rAF loop, one teardown.
// ponytail: meaningful blocks only; animating every text node causes jank.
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
    window.addEventListener("pointermove", onPointer, { passive: true });

    const ctx = gsap.context(() => {
      // immediateRender: false keeps content visible until its trigger fires,
      // so a missed trigger can never leave the page blank.
      // clearProps hands transform back to CSS once the tween lands, otherwise
      // the inline matrix from GSAP would kill the hover lift on cards.
      gsap.utils.toArray<HTMLElement>("section > .wrap > *").forEach((el) => {
        if (el.matches("[data-stagger]")) return;
        if (el.getBoundingClientRect().top < window.innerHeight * 0.88) return;
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          immediateRender: false,
          onComplete: () => gsap.set(el, { clearProps: "transform,opacity" }),
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        if (el.parentElement?.matches("[data-stagger]")) return;
        if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
        gsap.from(el, {
          y: 20,
          opacity: 0,
          duration: 0.7,
          ease: "power2.out",
          immediateRender: false,
          onComplete: () => gsap.set(el, { clearProps: "transform,opacity" }),
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      // Grid children get their own stagger so a row reads as one gesture.
      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
        const items = Array.from(group.children) as HTMLElement[];
        if (!items.length) return;
        if (items[0].getBoundingClientRect().top < window.innerHeight * 0.9) return;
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

      // Ornament parallax. Transform only — depth is a fraction of the
      // element's own height, so nothing can leak into the layout.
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

      // Line-level text reveal on headings and lead paragraphs. SplitText
      // restores original markup on revert, so React stays the source of truth.
      gsap.utils.toArray<HTMLElement>("h1, h2, .display, p.eyebrow").forEach((el) => {
        if (el.querySelector("pre, code")) return;
        if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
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
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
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
