# memindanao (the portfolio, the website, the start)

My personal website, where I might upload stuff like projects or other stuff about me.

**Live:** https://personal-website-xi-liart-80.vercel.app

## What it is
The homepage is a game-style menu, inspired by how Super Smash Bros. Melee's menus work, but in navy. Pick a section (About, Projects, Experience, Education, Resume, Contact) and it opens as its own screen.

- **Mouse:** hover to preview a section, click to open it.
- **Keyboard:** ↑ ↓ to move, Enter to open, Esc to go back.
- **Phones:** tap an option. The music player sits along the bottom.

Each screen has its own URL (`#about`, `#projects`, …), so links and the browser's Back button work.

There's also a music player with songs from my favourite albums, played through YouTube. Nothing plays until you press Play.

## Tech stack
- React 19 + Vite 6 + TypeScript
- Tailwind CSS v4 (colours and shared styles in `src/styles.css`, the menu's look in `src/menu.css`)
- Fonts: Doto (my name), Michroma (menu, headings, tags, dates), Courier New (everything you read as a sentence). Doto and Michroma are bundled with the site through `@fontsource`.
- Vitest for content checks
- Vercel (every push to `main` goes live; other branches get a preview link)

## Edit content
Almost everything lives in **`src/lib/content.ts`**: About facts, albums, games, skills, projects, experience, education, contact links and the music player's playlist. The menu and every screen are in `src/App.tsx`; the music player is in `src/components/`.

Images go in `public/` (album covers in `public/albums/`, game art in `public/games/`). The resume is `public/Evan_Mindanao_Resume.pdf`.

## Run it locally
```bash
npm install
npm run dev     # local preview
npm test        # content checks
npm run build   # what Vercel runs
```
Then open the localhost link it prints.
