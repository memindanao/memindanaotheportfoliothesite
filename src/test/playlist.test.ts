import { describe, expect, it } from "vitest";

import { albums, pickRandomIndex, playlist, shufflePlaylist } from "@/lib/content";

describe("Music player playlist", () => {
  it("contains the favourite song from each top-3 album", () => {
    const titles = playlist.map((t) => t.title);
    expect(titles).toEqual(expect.arrayContaining(["I Would Hate You If I Could", "World's End Rhapsody", "Champagne Supernova"]));
  });

  it("contains the six picked songs with their artists", () => {
    const picks = playlist.map((t) => `${t.title} — ${t.artist}`);
    expect(picks).toEqual(
      expect.arrayContaining([
        "Everyday — Modern Baseball",
        "I Will Follow You into the Dark — Death Cab for Cutie",
        "Wish You Were Here — Pink Floyd",
        "Cadmium — Pinegrove",
        "Reflection Eternal — Nujabes",
        "Counting Stars — Nujabes",
      ]),
    );
    expect(playlist).toHaveLength(9);
  });

  it("shuffling keeps every song exactly once and can change the first song", () => {
    const a = shufflePlaylist(playlist, () => 0);
    const b = shufflePlaylist(playlist, () => 0.999);
    expect([...a].sort((x, y) => x.title.localeCompare(y.title))).toEqual([...playlist].sort((x, y) => x.title.localeCompare(y.title)));
    expect(a[0]!.title).not.toBe(b[0]!.title);
  });

  it("shows each song's album cover, not a YouTube video frame", () => {
    for (const t of playlist) expect(t.cover).not.toContain("ytimg.com");
    const nujabes = playlist.filter((t) => t.album === "Modal Soul").map((t) => t.cover);
    expect(new Set(nujabes).size).toBe(1);
  });
});

describe("On repeat tile", () => {
  it("can pick any of the three top albums, and nothing else", () => {
    expect(albums).toHaveLength(3);
    expect(pickRandomIndex(albums.length, () => 0)).toBe(0);
    expect(pickRandomIndex(albums.length, () => 0.5)).toBe(1);
    expect(pickRandomIndex(albums.length, () => 0.9999)).toBe(2);
  });
});
