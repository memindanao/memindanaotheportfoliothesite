# memindanao (the portfolio, the website, the start)

My personal website, where I might upload stuff like projects or other stuff about me.

## Tech stack
- React 19 + Vite 6 + TypeScript
- Tailwind CSS v4 (all colours and effects live in `src/styles.css`)
- Vitest for a few content checks
- Vercel

## Edit content
Almost everything lives in **`src/lib/content.ts`**: About facts, albums, games, skills, projects, experience, contact links and the music player's playlist. The page layout is in `src/App.tsx`; the menu and music player are in `src/components/`.

Images go in `public/` (album covers in `public/albums/`, game art in `public/games/`).

## Run it locally
```bash
npm install
npm run dev     # local preview
npm test        # content checks
npm run build   # what Vercel runs
```
Then open the localhost link it prints.
