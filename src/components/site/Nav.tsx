"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/portfolio";
import { ArrowUpRight, GitHubIcon, MailIcon } from "@/components/ui/icons";

// Order follows the sections in app/page.tsx — same sequence, same numbering.
const links = [
  { href: "#about", label: "About", id: "about" },
  { href: "#skills", label: "Skills", id: "skills" },
  { href: "#work", label: "Work", id: "work" },
  { href: "#lab", label: "Lab", id: "lab" },
  { href: "#debug", label: "Debug", id: "debug" },
  { href: "#design", label: "Design", id: "design" },
  { href: "#spec", label: "Spec", id: "spec" },
  { href: "#visual-study", label: "Study", id: "visual-study" },
  { href: "#task", label: "Task", id: "task" },
  { href: "#flow", label: "Flow", id: "flow" },
  { href: "#contact", label: "Contact", id: "contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const progress = max > 0 ? Math.min(1, doc.scrollTop / max) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-42% 0px -52% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled || open
          ? "border-b border-line bg-bg/80 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <div ref={progressRef} className="nav-progress" aria-hidden="true" />
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <a
          href="#top"
          className="group flex items-center gap-3"
          aria-label="Aditya Fend — back to top"
        >
          <span className="relative grid size-9 place-items-center border border-line-strong font-mono text-[0.6875rem] tracking-[0.08em] transition-colors duration-300 group-hover:border-signal group-hover:text-signal">
            AF
            <span className="absolute -right-1 -top-1 size-1.5 bg-signal" />
          </span>
          <span className="hidden text-sm font-medium tracking-tight sm:block">
            Aditya Fend
            <span className="ml-2 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-faint">
              / UI Engineer
            </span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-4 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.id ? "true" : undefined}
              className={`nav-link link-underline relative px-1 py-2 font-mono text-[0.8125rem] uppercase tracking-[0.14em] transition-colors duration-300 ${
                active === link.id ? "text-signal" : "text-muted hover:text-ink"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="grid size-10 place-items-center rounded-full border border-line text-muted transition-colors duration-300 hover:border-line-strong hover:text-ink"
          >
            <GitHubIcon />
          </a>
          <a href={`mailto:${profile.email}`} className="btn btn-signal h-10 px-4 text-[0.8125rem]">
            Get in touch
            <ArrowUpRight className="btn-arrow" />
          </a>
        </div>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="flex h-10 items-center gap-2.5 border border-line px-3.5 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-ink md:hidden"
        >
          <span className="flex w-4 flex-col gap-1" aria-hidden="true">
            <span
              className={`h-px w-full bg-current transition-transform duration-300 ${
                open ? "translate-y-[2.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-px w-full bg-current transition-transform duration-300 ${
                open ? "-translate-y-[2.5px] -rotate-45" : ""
              }`}
            />
          </span>
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          ref={panelRef}
          className="menu-panel fixed inset-x-0 bottom-0 top-[4.5rem] z-40 overflow-y-auto border-t border-line bg-bg md:hidden"
        >
          <div className="wrap flex min-h-full flex-col justify-between py-10">
            <nav aria-label="Mobile" className="flex flex-col">
              {links.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-baseline justify-between border-b border-line py-3.5"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-[0.625rem] text-faint transition-colors duration-300 group-hover:text-signal">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="display text-4xl transition-transform duration-500 group-hover:translate-x-1.5">
                      {link.label}
                    </span>
                  </span>
                  <ArrowUpRight className="text-faint transition-colors group-hover:text-signal" />
                </a>
              ))}
            </nav>

            <div className="mt-12 space-y-6">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 text-lg text-ink"
              >
                <MailIcon className="text-signal" />
                {profile.email}
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-lg text-ink"
              >
                <GitHubIcon className="text-signal" />
                github.com/{profile.githubUser}
              </a>
              <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-faint">
                {profile.location} · {profile.availability}
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
