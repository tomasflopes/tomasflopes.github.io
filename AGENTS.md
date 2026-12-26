<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## This project

Personal site of Tomás Lopes: a landing page plus one page per project story.

- It is a static export (`output: "export"`). Everything is rendered at build time into `out/`, so nothing can depend on a server at runtime: no server actions, no request data, no image optimisation.
- `src/content.ts` holds the profile, projects, stops on the line and skills. A project's text and links live only in `projects`; its stop reuses them through `projectStation`.
- `stations` is ordered newest first, because the line opens on today and rides back in time from left to right. The current job goes first. `glance` is the summary under the hero, so update it too when the job changes.
- Stories are `content/stories/<slug>.mdx`. `stationId` must match a stop's `id` (the build fails if not), and the project needs `story: "<slug>"`. Diagrams are components in `src/stories/components.tsx`.
- `src/seo.ts` has the structured data for search engines, built from the profile and skills; its job title and employer need updating by hand when the job changes. The sitemap picks up new stories by itself.
- Project screenshots are optional: 1280 by 640 in `public/projects/`, set as `image` on the project.
- Link preview images come from `src/app/og/[file]/route.tsx`, one per story, with no manual step.
- Visits and clicks are counted by GoatCounter, set up in `src/app/layout.tsx` with the site code. A link is counted when it has `{...countClicks("Name")}` from `src/analytics.ts`; keep the names stable, because the history is stored under them. Links between pages are plain `<a>` tags, so each page load counts itself; switching to `next/link` would need the views counted by hand.
- Styles are plain CSS in `src/app/globals.css`, with colours as variables. Any colour change has to work in both themes and keep normal text at 4.5:1 contrast.
- The page must be readable without JavaScript and with reduced motion. Hero entrances are CSS animations for that reason.
- The copy is in Tomás's own voice. Fix mistakes, but don't rewrite it or add claims.
- Before finishing, run `pnpm run typecheck` and `pnpm run build`, and look at the result at phone width too.
- Pushing to `main` publishes the site: `.github/workflows/deploy.yml` builds it and deploys `out/` to GitHub Pages. Don't push without Tomás's go-ahead.
