import { useEffect, useState, type ReactNode } from "react";

import {
  DISCORD,
  PHOTO_URL,
  RESUME_URL,
  TAGLINE,
  albumMentions,
  albums,
  contacts,
  education,
  experience,
  facts,
  gameMentions,
  games,
  pickRandomIndex,
  projects,
  sections,
  skills,
} from "@/lib/content";
import { MusicPlayer } from "@/components/MusicPlayer";
import { SideNav, useView, type ViewId } from "@/components/SideNav";
import { SocialIcon } from "@/components/SocialIcon";
import { TypedName } from "@/components/TypedName";

const chip = "rounded border bg-navy-950/60 px-2.5 py-1 text-xs text-foreground";
const linkChip = `${chip} transition-colors hover:border-primary hover:text-primary`;
const tileTitle = "text-base font-bold text-foreground";
const smallNote = "text-xs text-muted-foreground";

// One section of the right-hand panel. Every view is in the page; only the open one is shown.
function View({ id, view, title, children }: { id: ViewId; view: ViewId; title: string; children: ReactNode }) {
  return (
    <section id={`view-${id}`} aria-labelledby={`h-${id}`} hidden={view !== id} className="view">
      <h2 id={`h-${id}`} className="text-[1.75rem] font-bold leading-tight tracking-tight text-foreground sm:text-3xl">
        {title}
      </h2>
      <div className="mt-8">{children}</div>
    </section>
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
      className={`panel group flex gap-4 p-5 transition-[opacity,border-color] duration-300 hover:border-primary md:col-span-2 md:flex-col ${pick === null ? "opacity-0" : "opacity-100"}`}
      data-testid="on-repeat"
    >
      <img
        src={a.cover}
        alt={`${a.title} by ${a.artist}, album cover`}
        width={240}
        height={240}
        className="aspect-square w-24 shrink-0 self-start rounded object-cover sm:w-28 md:w-full"
      />
      <div className="flex min-w-0 flex-col">
        <h3 className={tileTitle}>On repeat</h3>
        <p className={`${smallNote} mt-2`}>#{a.rank} album</p>
        <p className="font-bold text-foreground">{a.title}</p>
        <p className="text-sm text-muted-foreground">{a.artist}</p>
        <p className="mt-2 text-sm text-primary">♪ Favourite song: {a.song}</p>
        <span className="mt-3 text-sm text-muted-foreground transition-colors group-hover:text-primary md:mt-auto md:pt-3">
          Listen on Spotify ↗
        </span>
      </div>
    </a>
  );
}

function About({ view }: { view: ViewId }) {
  return (
    <View id="about" view={view} title="A bit about me">
      <dl className="grid gap-x-10 sm:grid-cols-2">
        {facts.map((f) => (
          <div key={f.label} className="min-w-0 border-t py-3">
            <dt className={smallNote}>{f.label}</dt>
            <dd className="mt-0.5 leading-relaxed text-foreground">{f.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-6">
        <OnRepeat />

        <div id="albums" className="panel p-5 md:col-span-4">
          <h3 className={tileTitle}>My top 3 albums</h3>
          <p className="mt-1 text-sm text-muted-foreground">The three albums I keep coming back to, and my favourite track from each:</p>
          <ul className="mt-3 space-y-1">
            {albums.map((a) => (
              <li key={a.url}>
                <a href={a.url} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded p-1.5 transition-colors hover:bg-accent">
                  <img src={a.cover} alt={`${a.title} by ${a.artist}, album cover`} width={48} height={48} className="h-12 w-12 shrink-0 rounded object-cover" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-foreground">
                      <span className="text-primary">#{a.rank}</span> {a.title}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {a.artist} · ♪ {a.song}
                    </p>
                  </div>
                  <span aria-hidden="true" className="ml-auto shrink-0 text-muted-foreground transition-colors group-hover:text-primary">↗</span>
                </a>
              </li>
            ))}
          </ul>
          <p className={`${smallNote} mt-4`}>Honourable mentions</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {albumMentions.map((m) => (
              <a key={m.url} href={m.url} target="_blank" rel="noreferrer" className={linkChip}>
                <em>{m.title}</em> · {m.artist}
              </a>
            ))}
          </div>
        </div>

        <div id="games" className="panel p-5 md:col-span-4">
          <h3 className={tileTitle}>My top 3 games</h3>
          <ol className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
            {games.map((g) => (
              <li key={g.title} className="flex flex-col items-center gap-2 rounded border bg-navy-950/60 p-2.5 text-center sm:p-4">
                <div className="flex h-12 w-full items-center justify-center sm:h-16">
                  <img src={g.image} alt={g.alt} className="max-h-full max-w-full object-contain" />
                </div>
                <p className="text-xs text-primary">#{g.rank}</p>
                <p className="text-xs font-bold leading-snug text-foreground sm:text-sm">{g.title}</p>
              </li>
            ))}
          </ol>
          <p className={`${smallNote} mt-4`}>Honourable mentions</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {gameMentions.map((m) => (
              <a key={m.url} href={m.url} target="_blank" rel="noreferrer" className={linkChip}>
                <em>{m.title}</em>
              </a>
            ))}
          </div>
        </div>

        <div className="panel flex flex-col p-5 md:col-span-2">
          <h3 className={tileTitle}>Currently building</h3>
          <p className="mt-3 font-bold text-primary">Course Scraper</p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            FastAPI + PostgreSQL backend for Carleton courses, with watchlists and seat alerts. Deployment is the next step.
          </p>
          <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
            <span className={chip}>FastAPI</span>
            <span className={chip}>PostgreSQL</span>
          </div>
        </div>

        <div id="skills" className="panel p-5 md:col-span-6">
          <h3 className={tileTitle}>Skills</h3>
          <div className="mt-4 grid gap-5 sm:grid-cols-3">
            {skills.map((s) => (
              <div key={s.group}>
                <h4 className="text-sm text-muted-foreground">{s.group}</h4>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {s.items.map((i) => (
                    <span key={i} className={chip}>
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </View>
  );
}

export default function App() {
  const view = useView();
  const current = sections.find((s) => s.id === view)!;

  useEffect(() => {
    document.title = view === "about" ? "Evan Mindanao" : `${current.label} · Evan Mindanao`;
  }, [view, current.label]);

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      {/* Background: the original polygon video, dimmed, desktop only */}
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

      <div className="relative z-10 flex min-h-screen flex-col lg:block">
        {/* Sidebar on desktop. On phones its parts flow into the page: header, sticky tabs, then the open section. */}
        <aside className="max-lg:contents lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:w-80 lg:flex-col lg:overflow-y-auto lg:border-r lg:bg-navy-950/85 lg:px-8 lg:py-8 lg:tall:py-10">
          <header className="sidebar-in px-5 pb-6 pt-8 max-lg:order-1 sm:px-8 lg:p-0">
            <div className="flex items-center gap-4 lg:tall:flex-col lg:tall:items-start">
              <img
                src={PHOTO_URL}
                alt="Photo of Evan Mindanao"
                width={112}
                height={112}
                className="h-16 w-16 shrink-0 rounded-md border object-cover sm:h-20 sm:w-20 lg:h-16 lg:w-16 lg:tall:h-28 lg:tall:w-28"
              />
              <div className="min-w-0">
                <p className="text-sm text-primary">Hey, I'm</p>
                <h1 className="text-[1.6rem] font-bold leading-tight tracking-tight text-foreground lg:text-[1.35rem] lg:tall:text-[1.7rem]">
                  <TypedName text="Evan Mindanao" />
                </h1>
              </div>
            </div>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground lg:text-sm lg:tall:text-[15px]">{TAGLINE}</p>
          </header>

          <SideNav view={view} />

          <div className="max-lg:order-5 lg:mt-auto lg:pt-6 lg:tall:pt-10">
            <MusicPlayer />
            <p className="mt-4 text-xs text-muted-foreground max-lg:hidden">© 2026 Evan Mindanao</p>
          </div>
        </aside>

        <main className="order-3 min-w-0 flex-1 px-5 pb-12 pt-10 sm:px-8 lg:ml-80 lg:px-16 lg:pb-20 lg:pt-16">
          <div className="max-w-3xl">
            <About view={view} />

            <View id="projects" view={view} title="A few course projects and side builds">
              <ol className="border-b">
                {projects.map((p) => (
                  <li key={p.title} className="border-t py-7">
                    <article>
                      <h3 className="text-lg font-bold leading-snug text-foreground sm:text-xl">{p.title}</h3>
                      <ul aria-label="Tech used" className="mt-3 flex flex-wrap gap-1.5">
                        {p.tags.map((t) => (
                          <li key={t} className={chip}>
                            {t}
                          </li>
                        ))}
                      </ul>
                      <ul className="mt-4 max-w-[65ch] list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-muted-foreground marker:text-primary">
                        {p.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </article>
                  </li>
                ))}
              </ol>
            </View>

            <View id="experience" view={view} title="Where I've worked">
              <ol className="border-b">
                {experience.map((e) => (
                  <li key={e.role} className="grid gap-x-6 gap-y-1 border-t py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline">
                    <div className="min-w-0">
                      <h3 className="text-lg font-bold text-foreground">{e.role}</h3>
                      <p className="mt-0.5 text-sm text-muted-foreground">{e.org}</p>
                    </div>
                    <p className="text-sm tabular-nums text-primary sm:order-first sm:col-start-2 sm:row-start-1">{e.dates}</p>
                  </li>
                ))}
              </ol>
            </View>

            <View id="education" view={view} title="Education">
              <div className="space-y-4">
                {education.map((s) => (
                  <article key={s.school} className="panel p-5 sm:p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <h3 className="text-lg font-bold text-foreground sm:text-xl">{s.school}</h3>
                      <p className="text-sm text-primary">{s.dates}</p>
                    </div>
                    {s.degree && <p className="mt-1 text-sm text-muted-foreground">{s.degree}</p>}
                    {s.courses.length > 0 && (
                      <>
                        <h4 className="mt-5 text-sm text-muted-foreground">Relevant courses</h4>
                        <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                          {s.courses.map((c) => (
                            <li key={c.code} className="rounded border bg-navy-950/60 p-3">
                              <p className="text-xs text-primary">{c.code}</p>
                              <p className="text-sm text-foreground">{c.name}</p>
                              <p className="mt-1 text-xs text-muted-foreground">{c.status}</p>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </article>
                ))}
              </div>
            </View>

            <View id="resume" view={view} title="Resume">
              <p className="text-muted-foreground">Everything on this site, condensed into one PDF.</p>
              {/* Opens the PDF in a new tab, where the browser's own viewer can save or print it. */}
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center rounded bg-primary px-5 py-3 font-bold text-primary-foreground transition-colors hover:bg-cream"
              >
                View my resume (PDF)
              </a>
            </View>

            <View id="contact" view={view} title="Contact">
              <ul className="border-b">
                {contacts.map((c) => (
                  <li key={c.url} className="border-t">
                    <a
                      href={c.url}
                      target={c.kind === "email" ? undefined : "_blank"}
                      rel="noreferrer"
                      className="group flex items-center gap-4 py-4 text-foreground transition-colors hover:text-primary"
                    >
                      <SocialIcon kind={c.kind} className="h-[18px] w-[18px] shrink-0 text-primary" />
                      <span className="min-w-0 truncate">{c.label}</span>
                      <span aria-hidden="true" className="ml-auto shrink-0 text-muted-foreground transition-colors group-hover:text-primary">
                        {c.kind === "email" ? "→" : "↗"}
                      </span>
                    </a>
                  </li>
                ))}
                <li className="flex items-center gap-4 border-t py-4 text-foreground">
                  <SocialIcon kind="discord" className="h-[18px] w-[18px] shrink-0 text-primary" />
                  Discord: {DISCORD}
                </li>
              </ul>
            </View>
          </div>
        </main>

        <footer className="order-4 px-5 pb-32 text-xs text-muted-foreground sm:px-8 lg:hidden">© 2026 Evan Mindanao</footer>
      </div>
    </div>
  );
}
