import { profile } from "@/data/portfolio";
import { ArrowUpRight, GitHubIcon, MailIcon } from "@/components/ui/icons";
import { AsciiMark } from "./AsciiMark";

export function Contact() {
  return (
    <section id="contact" className="section relative overflow-hidden">
      <div
        className="pointer-events-none absolute -bottom-64 left-1/2 size-[42rem] -translate-x-1/2 rounded-full bg-signal/[0.06] blur-[150px]"
        aria-hidden="true"
        data-parallax="12"
      />

      <div className="wrap relative">
        <div className="flex flex-wrap items-center justify-between gap-4" data-reveal>
          <div>
            <p className="eyebrow">11 / Contact</p>
            <div className="mt-6">
              <AsciiMark kind="contact" />
            </div>
          </div>
          <p className="flex items-center gap-2.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted">
            <span className="availability-dot size-1.5 rounded-full bg-signal" />
            Available — {profile.availability}
          </p>
        </div>

        <h2
          className="display mt-8 max-w-5xl text-balance text-[clamp(2.9rem,8vw,7rem)]"
          data-reveal
        >
          Let&apos;s build
          <br />
          something{" "}
          <span className="serif text-signal">precise.</span>
        </h2>

        <div className="mt-10 grid gap-8 border-t border-line pt-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <a
              href={`mailto:${profile.email}`}
              className="mail-link group"
            >
              <span className="mail-text font-mono text-[clamp(1.1rem,3.4vw,2rem)] tracking-[-0.04em] text-ink">
                {profile.email}
              </span>
              <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line-strong transition-all duration-300 group-hover:border-signal group-hover:bg-signal group-hover:text-black">
                <ArrowUpRight />
              </span>
            </a>
            <p className="mt-5 max-w-md text-[0.9375rem] leading-relaxed text-muted">
              Open to frontend and UI engineering roles, and to focused work on
              complex interfaces that need someone who can read the spec and ship
              it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="btn btn-signal">
                <MailIcon />
                Start a conversation
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                <GitHubIcon />
                github.com/{profile.githubUser}
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-6 font-mono text-[0.625rem] uppercase tracking-[0.14em] lg:border-t-0 lg:pt-0">
              <div>
                <dt className="text-faint">Location</dt>
                <dd className="mt-2 text-ink">{profile.location}</dd>
              </div>
              <div>
                <dt className="text-faint">Time zone</dt>
                <dd className="mt-2 text-ink">UTC+7</dd>
              </div>
              <div>
                <dt className="text-faint">Work</dt>
                <dd className="mt-2 text-ink">Remote · Worldwide</dd>
              </div>
              <div>
                <dt className="text-faint">Status</dt>
                <dd className="mt-2 text-signal">Open to roles</dd>
              </div>
            </dl>
            <div className="mt-8 hidden lg:block">
              <p className="text-[0.8125rem] leading-relaxed text-faint">
                Remote-first, comfortable across time zones.
              </p>
            </div>
          </div>
        </div>

        <footer className="mt-10 flex flex-col gap-4 border-t border-line pt-6 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {profile.name}</p>
          <p className="text-muted">
            Next.js 16 · Canvas 2D · SVG · no UI dependencies
          </p>
          <a href="#top" className="link-underline w-fit text-muted transition-colors hover:text-ink">
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
