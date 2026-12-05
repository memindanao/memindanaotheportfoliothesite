import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Download, Hammer } from "lucide-react";

import {
  DISCORD,
  PHOTO_URL,
  RESUME_URL,
  albumMentions,
  albums,
  contacts,
  experience,
  facts,
  gameMentions,
  games,
  pickRandomIndex,
  projects,
  skills,
} from "@/lib/content";
import { MusicPlayer } from "@/components/MusicPlayer";
import { PillNav } from "@/components/PillNav";
import { SocialIcon } from "@/components/SocialIcon";
import { TypedName } from "@/components/TypedName";
import { spotlight, spotlightTilt } from "@/components/spotlight";

const card = "spotlight rounded-2xl";
const chip = "rounded-full border bg-navy-900/80 px-3 py-1 font-mono text-xs text-foreground";
const label = "font-mono text-[11px] uppercase tracking-[0.2em] text-primary";

function SectionHeading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-6">
      <p className={label}>{kicker}</p>
      <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">{title}</h2>
    </div>
  );
}

// "On repeat" tile: one of the top 3 albums, picked at random on every page load.
// Picked in an effect so server and browser markup match; hidden until then to avoid a visible swap.
function OnRepeat() {
  const [pick, setPick] = useState<number | null>(null);
  useEffect(() => setPick(pickRandomIndex(albums.length)), []);
  const a = albums[pick ?? 0]!;
  return (
    <a
      href={a.url}
      target="_blank"
      rel="noreferrer"
      className={`${card} tilt group flex flex-col gap-4 p-5 transition-opacity duration-300 md:col-span-2 ${pick === null ? "opacity-0" : "opacity-100"}`}
      data-testid="on-repeat"
      {...spotlightTilt}
    >
      <div className="flex items-center justify-between">
        <span className={label}>On repeat</span>
        <span className="flex h-4 items-end gap-0.5" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="h-full w-1 origin-bottom rounded-sm bg-primary motion-safe:animate-eq" style={{ animationDelay: `${i * 0.18}s` }} />
          ))}
        </span>
      </div>
      <img src={a.cover} alt={`${a.title} by ${a.artist} — album cover`} className="aspect-square w-full max-w-64 self-center rounded-xl object-cover shadow-glow" />
      <div className="min-w-0">
        <p className="font-mono text-xs text-muted-foreground">#{a.rank} album</p>
        <h3 className="font-display text-xl font-semibold text-foreground">{a.title}</h3>
        <p className="text-sm text-muted-foreground">{a.artist}</p>
        <p className="mt-2 text-sm text-primary">♪ Favourite song: {a.song}</p>
      </div>
      <span className="mt-auto inline-flex items-center gap-1 text-sm text-muted-foreground group-hover:text-primary">
        Listen on Spotify <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </a>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      {/* Background: dimmed original video + glow + dot grid */}
      <video
        className="pointer-events-none fixed inset-0 h-full w-full object-cover opacity-20 max-sm:hidden motion-reduce:hidden"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="/bg-poly-poster.jpg"
        aria-hidden="true"
      >
        <source src="/bg-poly.mp4" type="video/mp4" />
      </video>
      <div className="backdrop-texture pointer-events-none fixed inset-0" aria-hidden="true" />

      <PillNav />

      <div id="top" className="relative z-10 mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-24 sm:px-6 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-14 lg:pt-28">
        {/* Sticky side column */}
        <aside className="lg:sticky lg:top-24 lg:h-[calc(100vh-7rem)] lg:overflow-y-auto lg:no-scrollbar">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <img
              src={PHOTO_URL}
              alt="Photo of Evan Mindanao"
              className="h-32 w-32 rounded-full border-2 border-primary object-cover shadow-glow lg:h-36 lg:w-36"
            />
            <p className="mt-5 font-mono text-sm text-primary">Hey, I'm</p>
            <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.1rem] lg:leading-[1.1]">
              <TypedName text="Evan Mindanao" />
            </h1>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-muted-foreground">
              Third-year Computer Science student at Carleton University, building backends, databases and the occasional silly game.
            </p>
          </div>
        </aside>

        {/* Scrolling content */}
        <main className="min-w-0 space-y-24 pb-28 sm:pb-20">
          {/* About */}
          <section id="about" data-reveal>
            <SectionHeading kicker="01 · About" title="A bit about me" />
            <div className={`${card} p-6`} {...spotlight}>
              <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {facts.map((f) => (
                  <div key={f.label} className="min-w-0">
                    <dt className={label}>{f.label}</dt>
                    <dd className="mt-1 leading-relaxed text-foreground">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="mt-6 grid auto-rows-auto grid-cols-1 gap-4 md:grid-cols-6">
              <OnRepeat />

              {/* Albums */}
              <div id="albums" className={`${card} p-5 md:col-span-4`} {...spotlight}>
                <span className={label}>My top 3 albums</span>
                <p className="mt-2 text-sm text-muted-foreground">The three albums I keep coming back to, and my favorite track from it:</p>
                <ul className="mt-3 space-y-2">
                  {albums.map((a) => (
                    <li key={a.url}>
                      <a href={a.url} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-xl p-1.5 transition-colors hover:bg-accent">
                        <img src={a.cover} alt={`${a.title} by ${a.artist} — album cover`} className="h-12 w-12 shrink-0 rounded-lg object-cover" />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-foreground"><span className="font-mono text-primary">#{a.rank}</span> {a.title}</p>
                          <p className="truncate text-xs text-muted-foreground">{a.artist} · ♪ {a.song}</p>
                        </div>
                        <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Honourable mentions</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {albumMentions.map((m) => (
                    <a key={m.url} href={m.url} target="_blank" rel="noreferrer" className={`${chip} transition-colors hover:border-primary hover:text-primary`}>
                      <em>{m.title}</em> — {m.artist}
                    </a>
                  ))}
                </div>
              </div>

              {/* Games */}
              <div id="games" className={`${card} p-5 md:col-span-4`} {...spotlight}>
                <span className={label}>My top 3 games</span>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {games.map((g) => (
                    <div key={g.title} className="flex flex-col items-center gap-3 rounded-xl border bg-navy-950/60 p-4 text-center">
                      <div className="flex h-20 w-full items-center justify-center">
                        <img src={g.image} alt={g.alt} className="max-h-full max-w-full object-contain" />
                      </div>
                      <div>
                        <p className="font-mono text-xs text-primary">#{g.rank}</p>
                        <h3 className="font-display text-base font-semibold text-foreground">{g.title}</h3>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Honourable mentions</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {gameMentions.map((m) => (
                    <a key={m.url} href={m.url} target="_blank" rel="noreferrer" className={`${chip} transition-colors hover:border-primary hover:text-primary`}>
                      <em>{m.title}</em>
                    </a>
                  ))}
                </div>
              </div>

              {/* Currently building */}
              <div className={`${card} tilt flex flex-col p-5 md:col-span-2`} {...spotlightTilt}>
                <span className={label}>Currently building</span>
                <Hammer className="mt-4 h-6 w-6 text-primary" aria-hidden="true" />
                <h3 className="mt-3 font-display text-lg font-semibold text-foreground">Course Scraper</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  FastAPI + PostgreSQL backend for Carleton courses, with watchlists and seat alerts. Deployment is the next step.
                </p>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                  <span className={chip}>FastAPI</span>
                  <span className={chip}>PostgreSQL</span>
                </div>
              </div>

              {/* Skills */}
              <div id="skills" className={`${card} p-5 md:col-span-6`} {...spotlight}>
                <span className={label}>Skills</span>
                <div className="mt-4 grid gap-5 sm:grid-cols-3">
                  {skills.map((s) => (
                    <div key={s.group}>
                      <h3 className="text-sm font-semibold text-foreground">{s.group}</h3>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {s.items.map((i) => (
                          <span key={i} className={chip}>{i}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Projects */}
          <section id="projects" data-reveal>
            <SectionHeading kicker="02 · Projects" title="A few course projects and side builds" />
            <div className="grid gap-5 md:grid-cols-2">
              {projects.map((p) => (
                <article key={p.title} className={`${card} tilt group flex flex-col overflow-hidden`} {...spotlightTilt}>
                  <div className={`${p.visual} relative flex h-32 items-end overflow-hidden border-b p-4`}>
                    <div className="visual-grid absolute inset-0" aria-hidden="true" />
                    <span className="relative font-mono text-2xl text-primary">{p.glyph}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">{p.title}</h3>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {p.tags.map((t) => (
                        <span key={t} className={chip}>{t}</span>
                      ))}
                    </div>
                    <ul className="mt-4 list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-primary">
                      {p.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Experience timeline */}
          <section id="experience" data-reveal>
            <SectionHeading kicker="03 · Experience" title="Where I've worked" />
            <ol className="relative ml-2 border-l pl-8">
              {experience.map((e) => (
                <li key={e.role} className="relative pb-8 last:pb-0">
                  <span
                    className={
                      "absolute -left-[41px] top-6 h-4 w-4 rounded-full border-2 border-primary " +
                      (e.current ? "bg-primary motion-safe:animate-pulse-dot" : "bg-navy-950")
                    }
                    aria-hidden="true"
                  />
                  <div className={`${card} p-5`} {...spotlight}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-foreground">{e.role}</h3>
                      <span className="font-mono text-xs text-primary">{e.dates}</span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{e.org}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Education */}
          <section id="education" data-reveal>
            <SectionHeading kicker="04 · Education" title="Education" />
            <div className="grid gap-5">
              <article className={`${card} p-6`} {...spotlight}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold text-foreground">Carleton University</h3>
                  <span className="font-mono text-xs text-primary">Sep 2025 – Apr 2028 (expected)</span>
                </div>
                <p className={`${label} mt-5`}>Relevant courses</p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {[
                    ["COMP 2404", "C++", "Completed"],
                    ["COMP 3005", "Databases / SQL", "Completed"],
                    ["COMP 3004", "Object-Oriented Software Engineering", "In progress"],
                    ["COMP 3203", "Computer Networking", "In progress"],
                  ].map(([code, name, status]) => (
                    <li key={code} className="rounded-xl border bg-navy-950/60 p-3">
                      <p className="font-mono text-xs text-primary">{code}</p>
                      <p className="text-sm text-foreground">{name}</p>
                      <p className="mt-1 font-mono text-[11px] text-muted-foreground">{status}</p>
                    </li>
                  ))}
                </ul>
              </article>
              <article className={`${card} p-6`} {...spotlight}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold text-foreground">Canadian University Dubai</h3>
                  <span className="font-mono text-xs text-primary">Sep 2023 – May 2025</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">Bachelor of Science, Computer Science</p>
              </article>
            </div>
          </section>

          {/* Resume */}
          <section id="resume" data-reveal>
            <div className={`${card} overflow-hidden p-8 text-center md:p-12`} {...spotlight}>
              <p className={label}>05 · Resume</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">Resume</h2>
              <p className="mx-auto mt-3 max-w-xl text-muted-foreground">Everything above, condensed into one PDF.</p>
              <a
                href={RESUME_URL}
                className="group mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download my resume (PDF)
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </div>
          </section>

          {/* Contact */}
          <section id="contact" data-reveal>
            <SectionHeading kicker="06 · Contact" title="Contact" />
            <div className="grid gap-3 sm:grid-cols-2">
              {contacts.map((c) => (
                <a
                  key={c.url}
                  href={c.url}
                  target={c.kind === "email" ? undefined : "_blank"}
                  rel="noreferrer"
                  className={`${card} group flex items-center gap-3 px-4 py-3 text-sm text-foreground`}
                  {...spotlight}
                >
                  <SocialIcon kind={c.kind} className="h-[18px] w-[18px] shrink-0 text-primary" />
                  <span className="truncate">{c.label}</span>
                  <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" aria-hidden="true" />
                </a>
              ))}
              <span className={`${card} flex items-center gap-3 px-4 py-3 text-sm text-foreground`} title="Discord" {...spotlight}>
                <SocialIcon kind="discord" className="h-[18px] w-[18px] shrink-0 text-primary" />
                Discord: {DISCORD}
              </span>
            </div>
          </section>

          <footer className="border-t pt-6 text-center font-mono text-xs text-muted-foreground lg:text-left">© 2026 Evan Mindanao</footer>
        </main>
      </div>
      <MusicPlayer />
    </div>
  );
}
