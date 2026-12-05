import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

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
import { playMenuSound } from "@/lib/menuSounds";
import { MusicPlayer } from "@/components/MusicPlayer";
import { SocialIcon } from "@/components/SocialIcon";

// Type: Michroma (class "ui") for short UI text such as titles, tags, dates and labels.
// Courier New, the body font, for anything read as a sentence. See menu.css.

export type Id = (typeof sections)[number]["id"];

// The description box reads out the selected option.
const blurb: Record<Id, string> = {
  about: "A bit about me",
  projects: "A few course projects and side builds",
  experience: "Where I've worked",
  education: "Education",
  resume: "Everything on this site, condensed into one PDF.",
  contact: "Contact",
};

const ids = sections.map((s) => s.id) as Id[];
const label = (id: Id) => sections.find((s) => s.id === id)!.label;
const openFromHash = (): Id | null => {
  if (typeof window === "undefined") return null;
  const h = window.location.hash.slice(1);
  return (ids as string[]).includes(h) ? (h as Id) : null;
};

const chip = "ui rounded border bg-navy-950/60 px-2.5 py-1 text-xs text-foreground";
// Honourable mentions keep Courier New: the album and game names are set in italics.
const mentionChip =
  "rounded border bg-navy-950/60 px-2.5 py-1 text-xs text-foreground transition-colors hover:border-primary hover:text-primary";
const tileTitle = "ui text-sm text-foreground";
const smallLabel = "ui ui-caps text-[11px] text-muted-foreground";

// ---------- the preview panel beside the menu (desktop) ----------

function Preview({ id }: { id: Id }) {
  switch (id) {
    case "about":
      return (
        <div className="flex gap-5">
          <img src={PHOTO_URL} alt="" width={112} height={112} className="h-28 w-28 shrink-0 rounded border object-cover" />
          <dl className="space-y-2 text-sm">
            {facts.slice(0, 4).map((f) => (
              <div key={f.label}>
                <dt className={smallLabel}>{f.label}</dt>
                <dd className="text-foreground">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      );
    case "projects":
      return (
        <ul className="space-y-3">
          {projects.map((p) => (
            <li key={p.title}>
              <p className="ui text-sm text-foreground">{p.title}</p>
              <p className="ui text-[11px] text-muted-foreground">{p.tags.join(" · ")}</p>
            </li>
          ))}
        </ul>
      );
    case "experience":
      return (
        <ul className="space-y-3">
          {experience.map((e) => (
            <li key={e.role}>
              <p className="ui text-sm text-foreground">{e.role}</p>
              <p className="text-xs text-muted-foreground">
                {e.org} · <span className="ui text-primary">{e.dates}</span>
              </p>
            </li>
          ))}
        </ul>
      );
    case "education":
      return (
        <ul className="space-y-3">
          {education.map((s) => (
            <li key={s.school}>
              <p className="ui text-sm text-foreground">{s.school}</p>
              <p className="ui text-xs text-primary">{s.dates}</p>
            </li>
          ))}
        </ul>
      );
    case "resume":
      return <p className="text-sm text-muted-foreground">One PDF, opens in a new tab.</p>;
    case "contact":
      return (
        <ul className="space-y-2 text-sm">
          {contacts.map((c) => (
            <li key={c.url} className="flex items-center gap-3 text-foreground">
              <SocialIcon kind={c.kind} className="h-4 w-4 shrink-0 text-primary" />
              {c.label}
            </li>
          ))}
        </ul>
      );
  }
}

// ---------- About ----------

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
        <p className={`${smallLabel} mt-2`}>#{a.rank} album</p>
        <p className="font-bold text-foreground">{a.title}</p>
        <p className="text-sm text-muted-foreground">{a.artist}</p>
        <p className="mt-2 text-sm text-primary">♪ Favourite song: {a.song}</p>
        <span className="ui mt-3 text-xs text-muted-foreground transition-colors group-hover:text-primary md:mt-auto md:pt-3">
          Listen on Spotify ↗
        </span>
      </div>
    </a>
  );
}

function About() {
  return (
    <div className="space-y-10">
      <div className="flex items-start gap-5">
        <img
          src={PHOTO_URL}
          alt="Photo of Evan Mindanao"
          width={112}
          height={112}
          className="h-20 w-20 shrink-0 rounded-md border object-cover sm:h-28 sm:w-28"
        />
        <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground">{TAGLINE}</p>
      </div>

      <dl className="grid gap-x-10 sm:grid-cols-2">
        {facts.map((f) => (
          <div key={f.label} className="min-w-0 border-t py-3">
            <dt className={smallLabel}>{f.label}</dt>
            <dd className="mt-0.5 leading-relaxed text-foreground">{f.value}</dd>
          </div>
        ))}
      </dl>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
        <OnRepeat />

        <div className="panel p-5 md:col-span-4">
          <h3 className={tileTitle}>My top 3 albums</h3>
          <p className="mt-1 text-sm text-muted-foreground">The three albums I keep coming back to, and my favourite track from each:</p>
          <ul className="mt-3 space-y-1">
            {albums.map((a) => (
              <li key={a.url}>
                <a href={a.url} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded p-1.5 transition-colors hover:bg-accent">
                  <img src={a.cover} alt={`${a.title} by ${a.artist}, album cover`} width={48} height={48} className="h-12 w-12 shrink-0 rounded object-cover" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-foreground">
                      <span className="ui font-normal text-primary">#{a.rank}</span> {a.title}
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
          <p className={`${smallLabel} mt-4`}>Honourable mentions</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {albumMentions.map((m) => (
              <a key={m.url} href={m.url} target="_blank" rel="noreferrer" className={mentionChip}>
                <em>{m.title}</em> · {m.artist}
              </a>
            ))}
          </div>
        </div>

        <div className="panel p-5 md:col-span-4">
          <h3 className={tileTitle}>My top 3 games</h3>
          <ol className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
            {games.map((g) => (
              <li key={g.title} className="flex flex-col items-center gap-2 rounded border bg-navy-950/60 p-2.5 text-center sm:p-4">
                <div className="flex h-12 w-full items-center justify-center sm:h-16">
                  <img src={g.image} alt={g.alt} className="max-h-full max-w-full object-contain" />
                </div>
                <p className="ui text-xs text-primary">#{g.rank}</p>
                <p className="text-xs font-bold leading-snug text-foreground sm:text-sm">{g.title}</p>
              </li>
            ))}
          </ol>
          <p className={`${smallLabel} mt-4`}>Honourable mentions</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {gameMentions.map((m) => (
              <a key={m.url} href={m.url} target="_blank" rel="noreferrer" className={mentionChip}>
                <em>{m.title}</em>
              </a>
            ))}
          </div>
        </div>

        <div className="panel flex flex-col p-5 md:col-span-2">
          <h3 className={tileTitle}>Currently building</h3>
          <p className="ui mt-3 text-sm text-primary">Course Scraper</p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            FastAPI + PostgreSQL backend for Carleton courses, with watchlists and seat alerts. Deployment is the next step.
          </p>
          <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
            <span className={chip}>FastAPI</span>
            <span className={chip}>PostgreSQL</span>
          </div>
        </div>

        <div className="panel p-5 md:col-span-6">
          <h3 className={tileTitle}>Skills</h3>
          <div className="mt-4 grid gap-5 sm:grid-cols-3">
            {skills.map((s) => (
              <div key={s.group}>
                <h4 className={smallLabel}>{s.group}</h4>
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
    </div>
  );
}

// ---------- what each option opens ----------

export function Detail({ id }: { id: Id }) {
  switch (id) {
    case "about":
      return <About />;
    case "projects":
      return (
        <ol className="border-b">
          {projects.map((p) => (
            <li key={p.title} className="border-t py-6">
              <article>
                <h3 className="ui text-base text-foreground">{p.title}</h3>
                <ul aria-label="Tech used" className="mt-2 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <li key={t} className={chip}>
                      {t}
                    </li>
                  ))}
                </ul>
                <ul className="mt-3 max-w-[65ch] list-disc space-y-1 pl-5 text-[15px] leading-relaxed text-muted-foreground marker:text-primary">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      );
    case "experience":
      return (
        <ol className="border-b">
          {experience.map((e) => (
            <li key={e.role} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t py-5">
              <div>
                <h3 className="ui text-base text-foreground">{e.role}</h3>
                <p className="text-sm text-muted-foreground">{e.org}</p>
              </div>
              <p className="ui text-xs text-primary">{e.dates}</p>
            </li>
          ))}
        </ol>
      );
    case "education":
      return (
        <div className="space-y-4">
          {education.map((s) => (
            <article key={s.school} className="panel p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                <h3 className="ui text-base text-foreground">{s.school}</h3>
                <p className="ui text-xs text-primary">{s.dates}</p>
              </div>
              {s.degree && <p className="mt-1 text-sm text-muted-foreground">{s.degree}</p>}
              {s.courses.length > 0 && (
                <>
                  <h4 className={`${smallLabel} mt-5`}>Relevant courses</h4>
                  <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                    {s.courses.map((c) => (
                      <li key={c.code} className="rounded border bg-navy-950/60 p-3">
                        <p className="ui text-xs text-primary">{c.code}</p>
                        <p className="text-sm text-foreground">{c.name}</p>
                        <p className="text-xs text-muted-foreground">{c.status}</p>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </article>
          ))}
        </div>
      );
    case "resume":
      // Opens the PDF in a new tab, where the browser's own viewer can save or print it.
      return (
        <a href={RESUME_URL} target="_blank" rel="noreferrer" className="menu-opt menu-opt-on inline-block px-6 py-3 text-sm">
          <span>View my resume (PDF)</span>
        </a>
      );
    case "contact":
      return (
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
      );
  }
}

// ---------- screens ----------

function Name() {
  return (
    <div>
      <p className="ui text-sm text-primary">Hey, I'm</p>
      <h1 className="menu-name" aria-label="Evan Mindanao">
        <span aria-hidden="true">EVAN</span>
        <span aria-hidden="true">
          MINDANAO
          <span className="menu-bird" />
        </span>
      </h1>
    </div>
  );
}

function Hint({ children }: { children: ReactNode }) {
  return <p className="menu-hint text-xs text-muted-foreground max-lg:hidden">{children}</p>;
}

export default function App() {
  const [selected, setSelected] = useState<Id>(() => openFromHash() ?? "about");
  const [open, setOpen] = useState<Id | null>(() => openFromHash());
  const buttons = useRef<Record<string, HTMLButtonElement | null>>({});
  // How the visitor last pointed: "touch" plays the menu sounds on taps; a mouse stays silent.
  const lastPointer = useRef("");
  const tapSound = (kind: "open" | "back") => {
    if (lastPointer.current === "touch") playMenuSound(kind);
  };

  useEffect(() => {
    document.title = open ? `${label(open)} · Evan Mindanao` : "Evan Mindanao · Computer Science Student";
  }, [open]);

  // The open screen lives in the URL hash, so the browser's Back button closes it.
  useEffect(() => {
    const sync = () => {
      const id = openFromHash();
      setOpen(id);
      if (id) setSelected(id);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const go = useCallback((id: Id | null) => {
    window.location.hash = id ?? "";
    if (!id) history.replaceState(null, "", window.location.pathname);
    setOpen(id);
    if (id) setSelected(id);
  }, []);

  // Back on the menu (not on first load): put keyboard focus on the option that was open.
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (!open) buttons.current[selected]?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Arrow keys move, Enter opens (native button), Esc / Backspace goes back.
  // Keyboard use also plays the menu sounds (taps do too, see tapSound; mouse clicks stay silent).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      lastPointer.current = "keyboard"; // Enter also fires a click: don't play the sound twice
      if (e.target instanceof HTMLInputElement) return;
      const onButton = (cls: string) => e.target instanceof HTMLElement && e.target.classList.contains(cls);
      if (open) {
        if (e.key === "Escape" || e.key === "Backspace") {
          e.preventDefault();
          playMenuSound("back");
          go(null);
        } else if (e.key === "Enter" && onButton("menu-back")) {
          playMenuSound("back");
        }
        return;
      }
      if (e.key === "Enter" && onButton("menu-opt")) {
        playMenuSound("open");
        return;
      }
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      e.preventDefault();
      playMenuSound("move");
      const i = ids.indexOf(selected);
      const next = ids[(i + (e.key === "ArrowDown" ? 1 : ids.length - 1)) % ids.length]!;
      setSelected(next);
      buttons.current[next]?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, selected, go]);

  return (
    <div
      className="relative min-h-screen overflow-x-clip bg-background text-foreground"
      onPointerDown={(e) => {
        lastPointer.current = e.pointerType;
      }}
    >
      {/* Background: the original polygon video, full screen at 80% so the polygons show to the edges. Desktop only. */}
      <video
        className="pointer-events-none fixed inset-0 h-full w-full object-cover opacity-80 max-sm:hidden motion-reduce:hidden"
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

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col px-5 pb-32 pt-10 sm:px-8 lg:px-12 lg:pb-10 lg:pt-12">
        {!open ? (
          <div key="menu" className="menu-screen flex flex-1 flex-col">
            <Name />

            <div className="mt-8 grid flex-1 gap-8 lg:mt-12 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-12">
              <nav aria-label="Main menu">
                <ul className="space-y-2.5 lg:space-y-3">
                  {ids.map((id, i) => {
                    const on = selected === id;
                    return (
                      <li key={id} className="menu-item" style={{ animationDelay: `${120 + i * 55}ms` }}>
                        <button
                          type="button"
                          ref={(el) => {
                            buttons.current[id] = el;
                          }}
                          onMouseEnter={() => setSelected(id)}
                          onFocus={() => setSelected(id)}
                          onClick={() => {
                            tapSound("open");
                            go(id);
                          }}
                          aria-describedby="menu-blurb"
                          className={`menu-opt w-full text-left ${on ? "menu-opt-on" : ""}`}
                        >
                          <span>
                            <span aria-hidden="true" className="menu-caret">
                              &gt;
                            </span>
                            {label(id)}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* Desktop: preview of the selected option */}
              <section aria-label={`${label(selected)} preview`} className="menu-preview max-lg:hidden">
                <div key={selected} className="menu-preview-in">
                  <p className="menu-label mb-4 text-xs text-primary">{label(selected)}</p>
                  <Preview id={selected} />
                </div>
              </section>
            </div>

            <div className="mt-8 max-lg:hidden lg:pr-[21.5rem]">
              <div className="menu-blurb">
                <p id="menu-blurb">
                  <span key={selected} className="menu-blurb-in inline-block">
                    {blurb[selected]}
                  </span>
                </p>
              </div>
              <Hint>↑ ↓ move · Enter open · Esc back · or just click</Hint>
            </div>
          </div>
        ) : (
          <div key={open} className="menu-detail">
            <button
              type="button"
              onClick={() => {
                tapSound("back");
                go(null);
              }}
              className="menu-back text-sm"
            >
              <span>&lt; Back</span>
            </button>
            <h2 className="menu-title mt-6">{label(open)}</h2>
            {blurb[open] !== label(open) && <p className="mt-2 text-muted-foreground">{blurb[open]}</p>}
            <div className="mt-8 max-w-3xl">
              <Detail id={open} />
            </div>
            <Hint>Esc back</Hint>
          </div>
        )}

        <footer className="mt-10 text-xs text-muted-foreground lg:mt-8">© 2026 Evan Mindanao</footer>
      </div>

      <div className="menu-player lg:fixed lg:bottom-5 lg:right-5 lg:z-40 lg:w-80">
        <MusicPlayer />
      </div>
    </div>
  );
}
