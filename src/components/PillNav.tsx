import { useEffect, useRef, useState } from "react";
import { sections } from "@/lib/content";

const LAST_ID = sections.at(-1)?.id ?? "contact";

// Floating pill navigation with scroll-spy. Scrolls horizontally on narrow screens.
export function PillNav() {
  const [active, setActive] = useState<string>(sections[0].id);
  const listRef = useRef<HTMLUListElement>(null);
  // True while a nav click should own the highlight (a short section near the page
  // bottom can't be scrolled to the top, so the scroll-spy would name a later section).
  const pinned = useRef(false);

  // Scroll-spy: the active section is the last one whose top has passed a line just
  // below the floating nav, so clicking a short section highlights that section.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      if (pinned.current) return;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setActive(LAST_ID);
        return;
      }
      const line = Math.min(200, window.innerHeight * 0.3);
      let current: string = sections[0].id;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) current = s.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const release = () => { pinned.current = false; };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("wheel", release, { passive: true });
    window.addEventListener("touchmove", release, { passive: true });
    window.addEventListener("keydown", release);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("wheel", release);
      window.removeEventListener("touchmove", release);
      window.removeEventListener("keydown", release);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Keep the active pill visible inside the horizontally scrolling list on phones.
  useEffect(() => {
    const list = listRef.current;
    const item = list?.querySelector<HTMLElement>(`[data-nav="${active}"]`);
    if (!list || !item) return;
    const target = item.offsetLeft - (list.clientWidth - item.clientWidth) / 2;
    list.scrollTo({ left: target, behavior: "smooth" });
  }, [active]);

  return (
    <nav aria-label="Sections" className="fixed inset-x-0 top-3 z-40 flex justify-center px-3">
      <div className="flex max-w-full items-center gap-1 rounded-full border bg-navy-950/70 p-1 shadow-glow backdrop-blur-xl">
        <a href="#top" className="hidden shrink-0 rounded-full px-3 py-1.5 font-mono text-sm lowercase text-foreground sm:block">
          memindanao
        </a>
        <ul ref={listRef} className="no-scrollbar flex min-w-0 items-center gap-0.5 overflow-x-auto">
          {sections.map((s) => {
            const isActive = active === s.id;
            return (
              <li key={s.id} className="shrink-0">
                <a
                  href={`#${s.id}`}
                  data-nav={s.id}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => {
                    pinned.current = true;
                    setActive(s.id);
                  }}
                  className={
                    "block rounded-full px-3 py-1.5 text-sm transition-colors " +
                    (isActive ? "bg-accent text-primary" : "text-muted-foreground hover:text-foreground")
                  }
                >
                  {s.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
