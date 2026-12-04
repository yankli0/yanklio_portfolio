# AGENTS.md

Guidance for any coding assistant working on this Astro 6 portfolio.

## Project commands

Use mise for every project command. `mise.toml` pins Node; npm ships with that runtime. Bootstrap with `mise trust`, `mise install`, and `mise run setup`.

- `mise run dev`: development at http://localhost:4321.
- `mise run build`: production build in `dist/`.
- `mise run preview`: preview the production build.
- `mise run check`: Astro and strict TypeScript checks.
- `mise run format` / `mise run format:check`: Prettier formatting for Astro, CSS, TypeScript, and `astro.config.mjs`.
- `mise run validate`: formatting, build, types, and `git diff --check`.
- Package maintenance: `mise exec -- npm install <package>`.

Keep npm scripts as the task implementation; do not bypass mise when running the project. Do not format Markdown content or unrelated files.

## Project skill

Read [skills/daisyui/SKILL.md](skills/daisyui/SKILL.md) before daisyUI UI work. This shared, agent-neutral skill and its references are usable by any assistant; no Codex-only installation or personal configuration is needed. Assistants without automatic skill discovery should follow this link directly.

## Structure and conventions

- `src/pages/`: Home, **Notes** (`/blog`), **Note** detail pages, RSS, robots, and 404.
- `src/components/`: reusable Astro components; header and footer have their own folders.
- `src/layouts/`: base metadata/shell (`BaseLayout.astro`) and Markdown **Note** layout (`MarkdownPostLayout.astro`).
- `src/config/site.ts`: shared copy, navigation, social links, toolbox groups, and optional fallback image.
- `src/blog/`, `src/content.config.ts`, `src/data/blog.ts`: Markdown **Notes**, `astro:assets`-validated schema, typed date-sorted access.
- `src/styles/global.css`: Tailwind 4 `@theme` tokens, `@tailwindcss/typography`, daisyUI 5 plugin configuration, **Garden** and **Forest** themes, `@layer base`/`@layer components`, and shared `@utility` rules.
- `src/scripts/ui.ts`: interactive theme toggling and segmented scroll-progress indicator.

Use imports first in Astro frontmatter, explicit types, destructured props, relative local imports, and four-space template indentation. Let Prettier wrap Astro, CSS, TypeScript, and `astro.config.mjs`. Preserve semantic headings, accessible control names, and `aria-current="page"`; decorative icons use `aria-hidden="true"`.

## Design system

- Use daisyUI 5 components with Tailwind 4 utilities and `@theme` tokens. Prefer `btn`, `navbar`, `badge`, `hero`, `table`, and `footer` over custom imitations; reserve scoped `<style>` blocks strictly for bespoke primitives (the segmented scroll progress indicator and local ASCII cat sizing).
- **Garden** is the light theme (warm paper surfaces); **Forest** is dark (dark charcoal surfaces). Both keep theme corner radii at `0.125rem` (2px) and `--depth: 0; --noise: 0;`.
- Use strictly classical daisyUI 5 semantic color tokens per [docs/adr/0001-daisyui-classical-color-slots.md](docs/adr/0001-daisyui-classical-color-slots.md): `primary` (amber highlight/hover), `secondary` (sage links, navigation, theme toggle), `accent` (terracotta metadata, tags, table headers, footer), `info` (teal section headings and focus rings), and `error` (brick-red **Note** marker `→`, switching to `primary-content` on `primary` hover), with matching `neutral`, `success`, and `warning` definitions. Do not introduce custom `--color-*` tokens.
- Prefer plain links (`link`) for navigation and content destinations; reserve `btn` for actions. Keep the flat terminal-minimalist editorial style without decorative slogans, Bento card grids, or redundant calls to action.
- Keep the sticky header and segmented scroll progress bar in `BaseLayout.astro` (paired with hidden native scrollbars). Preserve anchor scroll clearance and narrow-screen gutters.
- Use `PageHeader.astro` for visible **Note** detail titles (`<h1>`), visually hidden `sr-only` `<h1>` headings on Home, **Notes**, and 404, and `SectionHeader.astro` for section/subsection headings. Style **Note** Markdown prose via `@tailwindcss/typography` (`prose`).
- Serve JetBrains Mono (weights 400, 500, 600, 700) via Astro 6's built-in Fonts API (`fontProviders.fontsource()`) and `<Font />`; do not reintroduce `font-synthesis: weight` or hardcoded `html { font-size: 16px; }`.
- Use `700px` for the primary mobile breakpoint and `420px` only where narrow-phone layout requires it. Avoid horizontal overflow.

## Preserved product decisions

- Keep the ASCII cat and existing site content.
- Keep both disabled `???` **Notes** destinations (with distinct accessible names) until replacements are requested.
- Keep optional **Note** images (`astro:assets` `image()`) and optional fallback social image support without emitting 404 image URLs.
- Keep the visible footer version as authored text.
- **Note** detail headers share the flat presentation of **Notes** list entries without an Open button, aligned with the **Note** body.
- Stay a pure MPA (no `<ClientRouter />` View Transitions).

## Content, metadata, and theme behavior

Published **Notes** match `src/blog/**/[^_]*.md`. Schema fields are `title`, `pubDate`, `description`, `author`, optional `image` (`astro:assets` `image()`), and `tags`. Use `getBlogPosts()` for typed, date-sorted entries; dynamic paths use `post.id`; render via `await render(post)`.

Use `isNavigationItemActive()` rather than duplicating pathname logic. `astro.config.mjs` owns the canonical site URL and `trailingSlash: "never"`; derive URLs from `Astro.site` or route context `site` without trailing slashes. `BaseLayout.astro` owns canonical, RSS autodiscovery, Open Graph, Twitter, and JSON-LD metadata (including `BlogPosting` when `pageType="article"`). Do not advertise nonfunctional search structured data.

Do not hardcode `data-theme` on `<html>` so daisyUI's `forest --prefersdark` works when JavaScript is disabled. Apply stored/system theme before paint via the inline initializer and keep `src/scripts/ui.ts` consistent, including migration of legacy `light`/`dark` preferences. Theme controls must report `aria-pressed` accessibly.

## Verification and workflow

- Run `mise run validate` before handoff.
- Visually check Home, **Notes**, a **Note** detail page, and 404 at desktop and mobile widths (`<= 700px`, `<= 420px`) when shared UI changes.
- Check horizontal overflow, keyboard focus, hover contrast, navigation state, disabled controls, both **Garden** and **Forest** themes (including no-JS dark mode), persistence, and footer spacing.
- Inspect generated RSS, robots, and metadata when URL/metadata behavior changes.
- Remove temporary screenshots, scripts, and logs from the repository.
- Preserve unrelated dirty-worktree changes. Stage only the intended files.
- Clarify ambiguous broad design work before editing. Keep visual revisions uncommitted until the user explicitly approves the design. Once approved, use separate meaningful commits for independent changes.
- Use the user-requested branch name; otherwise use a separate `codex/` branch.

## Agent skills

### Issue tracker

Issues and specs are tracked in GitHub Issues (`yankli0/yanklio_portfolio`) via `gh`. See `docs/agents/issue-tracker.md`.

### Triage labels

Default five-role vocabulary (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context layout (`GLOSSARY.md` and `docs/adr/` at the repo root). See `docs/agents/domain.md`.
