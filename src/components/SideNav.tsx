import { useEffect, useRef, useState } from "react";
import { sections } from "@/lib/content";

export type ViewId = (typeof sections)[number]["id"];

const ids = sections.map((s) => s.id) as readonly string[];
const fromHash = (): ViewId => {
  const h = typeof window === "undefined" ? "" : window.location.hash.slice(1);
  return (ids.includes(h) ? h : sections[0].id) as ViewId;
};

// The open section lives in the URL hash (#projects), so links, Back and refresh all work.
export function useView(): ViewId {
  const [view, setView] = useState<ViewId>(fromHash);
  useEffect(() => {
    const sync = () => {
      setView(fromHash());
      window.scrollTo(0, 0);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  return view;
}

// Vertical menu in the sidebar on desktop; a sticky row of tabs under the header on phones.
export function SideNav({ view }: { view: ViewId }) {
  const listRef = useRef<HTMLUListElement>(null);

  // Phones: keep the open tab visible inside the horizontally scrolling row.
  useEffect(() => {
    const list = listRef.current;
    const item = list?.querySelector<HTMLElement>(`[data-nav="${view}"]`);
    if (!list || !item || list.scrollWidth <= list.clientWidth) return;
    // Measured on screen: the items' entrance animation makes offsetLeft unreliable.
    const offset = item.getBoundingClientRect().left - list.getBoundingClientRect().left + list.scrollLeft;
    list.scrollTo({ left: offset - (list.clientWidth - item.offsetWidth) / 2, behavior: "smooth" });
  }, [view]);

  return (
    <nav
      aria-label="Sections"
      className="z-30 max-lg:sticky max-lg:top-0 max-lg:order-2 max-lg:border-y max-lg:bg-navy-950/95 lg:mt-6 lg:tall:mt-10"
    >
      <ul ref={listRef} className="no-scrollbar flex overflow-x-auto px-2 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
        {sections.map((s) => {
          const active = view === s.id;
          return (
            <li key={s.id} className="shrink-0">
              <a
                href={`#${s.id}`}
                data-nav={s.id}
                aria-current={active ? "page" : undefined}
                className={
                  "nav-link group flex items-center px-3 py-3 text-[15px] transition-colors lg:px-0 lg:py-1 lg:tall:py-1.5 " +
                  (active ? "text-foreground" : "text-muted-foreground hover:text-foreground")
                }
              >
                <span aria-hidden="true" className="nav-caret mr-2 text-primary max-lg:hidden">
                  &gt;
                </span>
                <span className="nav-label">{s.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
