import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import App, { Detail, type Id } from "@/App";
import { ageOn, sections } from "@/lib/content";

const ids = sections.map((s) => s.id) as Id[];
// The first screen (the menu) and every screen it opens.
const menu = renderToString(<App />);
const screen = Object.fromEntries(ids.map((id) => [id, renderToString(<Detail id={id} />)])) as Record<Id, string>;
const all = menu + Object.values(screen).join("");

describe("Menu", () => {
  it("lists every section as a menu option", () => {
    const nav = menu.slice(menu.indexOf('aria-label="Main menu"'), menu.indexOf("</nav>"));
    for (const s of sections) expect(nav).toContain(s.label);
    expect(nav.match(/<button/g)).toHaveLength(sections.length);
  });

  it("shows the name on two lines, read out as one name, ending in the hummingbird", () => {
    expect(menu).toContain('aria-label="Evan Mindanao"');
    expect(menu).toMatch(/<span aria-hidden="true">EVAN<\/span><span aria-hidden="true">MINDANAO<span class="menu-bird"><\/span><\/span>/);
  });

  it("has no contact links or resume button on the menu itself", () => {
    expect(menu).not.toContain("mailto:");
    expect(menu).not.toContain("Resume.pdf");
  });
});

describe("Screens", () => {
  it("keeps albums, games, currently building and skills inside About", () => {
    expect(screen.about).toContain("My top 3 albums");
    for (const title of ["Peripheral Vision", "Modal Soul", "Morning Glory"]) {
      expect(screen.about).toContain(title);
    }
    expect(screen.about).toContain("My top 3 games");
    expect(screen.about).toContain("Currently building");
    expect(screen.about).toContain("Skills");
    expect(screen.about).toContain('data-testid="on-repeat"');
  });

  it("has the education screen with both universities", () => {
    expect(screen.education).toContain("Carleton University");
    expect(screen.education).toContain("Canadian University Dubai");
  });

  it("opens the resume PDF in a new tab", () => {
    expect(screen.resume).toMatch(/href="[^"]*\.pdf"[^>]*target="_blank"/i);
    expect(screen.resume).toContain("View my resume (PDF)");
  });

  it("shows Discord as text, not a link", () => {
    expect(screen.contact).toMatch(/Discord: (<!-- -->)?shyylent/);
    expect(screen.contact).not.toContain("discord.com");
  });

  it("project entries have no links", () => {
    expect(screen.projects).not.toContain("<a ");
  });
});

describe("Things the site must not have", () => {
  it("has no internship badge", () => {
    expect(all).not.toContain("Open to Summer 2027 internships");
  });

  it("has no GitHub contributions chart or local time tile", () => {
    expect(all).not.toContain("GitHub contributions");
    expect(all).not.toContain("ghchart");
    expect(all).not.toContain("Local time");
  });

  it("has none of the removed Lovable effects", () => {
    for (const cls of ["spotlight", "tilt", "backdrop-texture", "visual-grid", "shadow-glow", "animate-pulse-dot", "animate-eq"]) {
      expect(all).not.toContain(cls);
    }
  });

  it("uses the repo's own media files, not Lovable's", () => {
    expect(all).not.toContain("/site-assets/");
  });
});

describe("Age", () => {
  it("goes up on the birthday, not before", () => {
    expect(ageOn("2004-03-08", new Date(2027, 2, 7))).toBe(22);
    expect(ageOn("2004-03-08", new Date(2027, 2, 8))).toBe(23);
  });
});
