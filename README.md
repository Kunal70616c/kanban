# Kanban

A minimal, personal kanban board for the web. No accounts, no backend, no clutter. Your board lives in your browser.

**Live:** https://kunal70616c.github.io/kanban/

## Features

- Three columns: **Open**, **In Progress**, **Done**
- Drag and drop between and within columns, with keyboard support
- Inline add, edit and delete
- Optional description and plain-text assignee on each card
- Saved automatically in your browser (localStorage)
- Export and import your board as JSON for backups
- Random productivity quote on each visit
- Dark, minimal UI with a subtle parallax star background (respects reduced-motion settings)

## Tech stack

- [Next.js](https://nextjs.org/) (static export) and TypeScript
- [Tailwind CSS](https://tailwindcss.com/)
- [dnd-kit](https://dndkit.com/) for drag and drop
- [Framer Motion](https://www.framer.com/motion/) for animation
- [Lucide](https://lucide.dev/) icons
- GitHub Pages and GitHub Actions for hosting and deploys

## Getting started

```bash
git clone https://github.com/Kunal70616c/kanban.git
cd kanban
npm install
npm run dev
```

Open http://localhost:3000/kanban. The `/kanban` path comes from `basePath` in `next.config.ts`.

## Project structure

```
src/
  app/            # layout, page, icon, global styles
  components/     # Board, Column, SortableCard, CardView, QuoteBlock, Background
  hooks/useBoard  # board state and persistence
  lib/            # types, storage (localStorage + export/import), quotes
```

## Your data

Everything is stored in your browser's localStorage under the key `kanban:v1`. Nothing is sent to a server, and nobody else can see your board.

- Data is per browser and per device.
- Clearing site data wipes the board. Private windows don't keep it.
- Safari may clear storage for sites not visited in about a week.

Use **Export** regularly to keep a backup, and **Import** to restore one.

## Deploying your own

1. Fork this repo.
2. In the fork, go to Settings, then Pages, and set Source to **GitHub Actions**.
3. If your repo isn't named `kanban`, change `basePath` in `next.config.ts` to match (or remove it if you're deploying to the root of a domain).
4. Push to `main`. The workflow in `.github/workflows/deploy.yml` builds and deploys the site.

## Customizing

- **Quotes:** edit `src/lib/quotes.ts`.
- **Columns:** edit `COLUMNS` and the `ColumnId` type in `src/lib/types.ts`. Existing exports from old column setups won't import cleanly, so bump the `version` if you change the shape.
- **Background:** tweak the star layers in `src/components/Background.tsx`.

## License

MIT. See [LICENSE](LICENSE).
