import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import App from "@/App";
import { ageOn } from "@/lib/content";

const html = renderToString(<App />);
const aside = html.slice(html.indexOf("<aside"), html.indexOf("</aside>"));

describe("Portfolio page content", () => {
  it("shows all three albums in the top 3 albums tile", () => {
    expect(html).toContain("My top 3 albums");
    for (const title of ["Peripheral Vision", "Modal Soul", "Morning Glory"]) {
      expect(html).toContain(title);
    }
  });

  it("has no internship badge", () => {
    expect(html).not.toContain("Open to Summer 2027 internships");
  });

  it("has the education section with both universities", () => {
    expect(html).toContain('id="view-education"');
    expect(html).toContain("Carleton University");
    expect(html).toContain("Canadian University Dubai");
  });

  it("left column has no contact links and no resume button", () => {
    expect(aside).not.toContain("mailto:");
    expect(aside).not.toContain("github.com/memindanao");
    expect(aside).not.toContain("Resume.pdf");
  });

  it("has no GitHub contributions chart or local time tile", () => {
    expect(html).not.toContain("GitHub contributions");
    expect(html).not.toContain("ghchart");
    expect(html).not.toContain("Local time");
  });

  it("project cards have no GitHub buttons that all point at the profile page", () => {
    const projects = html.slice(html.indexOf('id="view-projects"'), html.indexOf('id="view-experience"'));
    expect(projects.length).toBeGreaterThan(0);
    expect(projects).not.toContain("github.com/memindanao");
  });

  it("puts every section in the page, with only About open at first", () => {
    for (const id of ["about", "projects", "experience", "education", "resume", "contact"]) {
      expect(html).toContain(`id="view-${id}"`);
    }
    expect(html).toMatch(/<section id="view-about"(?![^>]*hidden)/);
    expect(html).toMatch(/<section id="view-projects"[^>]*hidden/);
  });

  it("sidebar menu links to every section", () => {
    expect(aside.length).toBeGreaterThan(0);
    for (const id of ["about", "projects", "experience", "education", "resume", "contact"]) {
      expect(aside).toContain(`href="#${id}"`);
    }
  });

  it("has none of the removed Lovable effects", () => {
    for (const cls of ["spotlight", "tilt", "backdrop-texture", "visual-grid", "shadow-glow", "animate-pulse-dot", "animate-eq"]) {
      expect(html).not.toContain(cls);
    }
  });

  it("uses the repo's own media files, not Lovable's", () => {
    expect(html).not.toContain("/site-assets/");
  });
});

describe("Age", () => {
  it("goes up on the birthday, not before", () => {
    expect(ageOn("2004-03-08", new Date(2027, 2, 7))).toBe(22);
    expect(ageOn("2004-03-08", new Date(2027, 2, 8))).toBe(23);
  });
});
