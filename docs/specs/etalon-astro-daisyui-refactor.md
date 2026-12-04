# Spec: Etalon Astro 6 & daisyUI 5 Portfolio Refactor

## Problem Statement

After a major visual redesign, the portfolio looks right to visitors, but its implementation has drifted away from Astro 6 and daisyUI 5 / Tailwind 4 best practices. Almost every layout and component overrides daisyUI primitives in custom scoped stylesheets alongside unlayered CSS and a parallel root token layer; theme color slots are incomplete and misassigned (including a hover contrast regression on **Note** list markers); native Astro 6 capabilities such as the built-in Fonts API and validated asset schemas are unused; and several real defects exist in production output (a broken fallback social preview image, dangling `aria-labelledby` attributes on **Notes** cards, duplicate accessible names on disabled placeholders, inconsistent trailing slashes between pages and RSS, no-JS dark mode blocked by a hardcoded theme attribute, missing RSS autodiscovery, and generic JSON-LD on **Note** detail pages). In addition, project guidance has fallen out of sync with the actual visual design and codebase structure, making future maintenance and agent-assisted changes error-prone.

## Solution

Bring the repository to an etalon Astro 6 + daisyUI 5 / Tailwind 4 architecture while preserving the exact rendered visual style across **Garden** (light) and **Forest** (dark) themes. Replace hand-rolled scoped layout/component overrides with Tailwind 4 `@theme` tokens, utility-first composition, `@tailwindcss/typography` for **Note** prose, and idiomatic daisyUI 5 component structure backed exclusively by classical daisyUI color tokens (as documented in ADR 0001). Adopt Astro 6's built-in Fonts API and validated image assets, fix all accessibility, SEO, URL, and no-JS theme defects, clean up unused dependencies/assets and tooling hygiene, and align repository documentation with the current visual source of truth and domain glossary.

## User Stories

1. As a site visitor, I want the refactored portfolio to preserve its exact warm-paper **Garden** and dark-charcoal **Forest** terminal-minimalist visual style, so that the upgrade improves quality without changing the look and feel I expect.
2. As a site visitor with JavaScript disabled and dark mode enabled in my OS, I want the site to render automatically in the **Forest** theme without a flash of light surfaces, so that my system preference is respected even without client scripts.
3. As a site visitor who toggles the theme, I want my chosen **Garden** or **Forest** preference to apply immediately, persist across reloads and tabs, and migrate any legacy light/dark preference cleanly, so that my reading environment stays consistent.
4. As a site visitor with a custom browser root font size, I want the site to respect my browser's default font-size preference instead of forcing a hardcoded root pixel size, so that text scales comfortably for my eyes.
5. As a site visitor reading any page, I want real JetBrains Mono font weights (400, 500, 600, and 700) to be preloaded and self-hosted without browser-synthesized faux bold, so that headings and ASCII art render crisply with minimal layout shift.
6. As a site visitor scrolling long pages, I want the custom segmented scroll progress indicator to remain paired with the hidden native scrollbar, so that the minimal editorial aesthetic is preserved.
7. As a reader browsing **Notes**, I want hovering or focusing a **Note** title link to keep the `→` marker clearly readable against the amber `primary` highlight background, so that interactive focus and hover states meet contrast expectations.
8. As a reader viewing a **Note** detail page, I want Markdown prose (paragraphs, headings, lists, blockquotes, inline code, code blocks, tables, and links with hover highlights) to be consistently styled via Tailwind typography in the site's monospace paper aesthetic, so that long-form writing is effortless to read.
9. As a keyboard or screen-reader user browsing **Notes**, I want every **Note** card's `aria-labelledby` attribute to reference a valid heading ID, so that landmarks and articles announce their titles accurately.
10. As a screen-reader user browsing **Notes**, I want each disabled `???` publishing destination button to have a distinct, meaningful accessible name, so that I can tell the placeholders apart.
11. As a keyboard user toggling themes, I want the theme control to remain a semantic button that accurately reports its pressed state via `aria-pressed`, so that assistive technology announces whether **Forest** is active.
12. As a mobile visitor on narrow screens (at or below 700px and 420px), I want the header, navigation, toolbox table, **Notes** list, and footer to adapt cleanly with zero horizontal overflow, so that all content stays readable on phones.
13. As an RSS reader user, I want every page to advertise the site's RSS feed via an autodiscovery `<link rel="alternate" type="application/rss+xml">`, so that feed readers find the feed automatically from any URL.
14. As an RSS subscriber, I want every feed item URL to match the canonical non-trailing-slash URL used across the site, so that bookmarks and feed links never diverge or trigger unnecessary redirects.
15. As a visitor sharing a page on social platforms, I want social preview metadata (`og:image` and `twitter:image`) to be emitted only when a valid image exists rather than pointing to a missing 404 image, so that link previews never break.
16. As a search engine or structured-data consumer crawling a **Note** detail page, I want `BlogPosting` JSON-LD metadata alongside the site's `WebSite` and `Person` graph, so that published **Notes** are accurately indexed as articles.
17. As a site author adding an optional image to a **Note**, I want frontmatter image paths to be validated and optimized at build time through Astro's asset pipeline, so that broken image references fail fast during build.
18. As a maintainer working on UI components, I want layout, spacing, and typography to use Tailwind 4 `@theme` tokens and utility classes inside proper CSS layers with idiomatic daisyUI 5 markup, so that utility classes always win the cascade and scoped CSS is reserved for bespoke primitives.
19. As a maintainer working on themes, I want both **Garden** and **Forest** to define the complete set of classical daisyUI semantic colors (including `neutral` and `warning`) with zero custom `--color-*` tokens, so that every daisyUI component stays visually coherent.
20. As a maintainer running formatting and validation, I want Prettier checks to cover TypeScript and Astro configuration modules in addition to templates and stylesheets, and dev-only tooling to live in `devDependencies` without unused packages or dead assets, so that the repository stays clean and uniform.
21. As a contributor working across operating systems or filesystems, I want repository line endings normalized via `.gitattributes`, so that diffs remain focused on real code changes rather than CRLF/LF noise.
22. As a future contributor or coding assistant, I want project documentation, the domain glossary, and ADR 0001 to accurately reflect the rendered UI, classical daisyUI color slot assignments, Astro 6 Fonts API, and **Note**/**Notes**/**Garden**/**Forest** terminology, so that future work never accidentally reverts intentional design decisions.

## Implementation Decisions

- **Visual source of truth**: The current rendered UI is the authoritative visual specification. Existing project guidance will be updated to match the current rendered UI rather than restoring pre-redesign visual patterns (such as joined tabs, ruled headings, or offset-shadow buttons).
- **Domain terminology**: **Note**, **Notes**, **Garden**, and **Forest** are the canonical domain terms across copy and documentation, while the existing `/blog` URL route remains unchanged for link stability.
- **Classical daisyUI color tokens only (ADR 0001)**: Both **Garden** and **Forest** themes remain named `garden` and `forest` (preserving stored user preferences and legacy `light`/`dark` migration) and use exclusively classical daisyUI 5 token names with no custom `--color-*` tokens:
  - `primary`: amber highlight and hover fill (with dark `primary-content`).
  - `secondary`: sage green for links, navigation items, and theme toggle (replacing its duplicate `base-200` value).
  - `accent`: terracotta for muted metadata, tags, table headers, and footer text.
  - `info`: teal for section headings and focus-visible outlines.
  - `error`: brick red for the decorative `→` marker on **Note** list links, switching to `primary-content` on hover and focus-visible against the `primary` highlight background.
  - `neutral`, `success`, and `warning` (and their `*-content` pairs) are explicitly completed in both themes to harmonize with the palette.
- **Tailwind 4 & daisyUI 5 stylesheet architecture**:
  - Consolidate active layout and typography tokens into Tailwind 4's `@theme` block and drop unused custom tokens.
  - Prune the daisyUI plugin `include` list to only the modules actively used (removing unused scrollbar, scroll-gutter, scroll-lock, and overridden link modules).
  - Move any retained shared helper classes into `@layer components` so Tailwind utilities always win the cascade.
  - Remove hardcoded root `16px` font-size and `font-synthesis: weight`; retain hidden native scrollbars paired with the segmented header scroll indicator.
  - Keep `@utility btn` narrowly scoped so border/outline button variants are not stripped globally, and align `@utility link` with `secondary`.
- **Component & layout refactor**:
  - Refactor the base layout, header, navigation, logo, theme toggle, footer, tag badge, **Note** header, toolbox table, and error hero to use idiomatic daisyUI 5 component structure (`navbar`/`navbar-start`/`navbar-end`, `footer sm:footer-horizontal`, `badge-soft`, `overflow-x-auto` around `table`, `hero`) and Tailwind 4 utilities.
  - Reserve scoped stylesheets strictly for genuinely bespoke visual primitives (the segmented scroll progress bar and local ASCII art sizing).
  - Replace hand-rolled Markdown prose styling in the **Note** detail layout with `@tailwindcss/typography` (`prose`) lightly customized for the monospace paper aesthetic, including consistent link hover highlights.
- **Astro 6 native capabilities & MPA model**:
  - Stay a pure MPA with no `<ClientRouter />` View Transitions.
  - Adopt Astro 6's built-in Fonts API with the Fontsource provider for JetBrains Mono (weights 400, 500, 600, and 700), removing manual font-face declarations and static font files.
  - Migrate **Note** frontmatter `image` validation to Astro's content collection `image()` asset schema helper.
  - Standardize on `trailingSlash: "never"` in Astro configuration and align internal links and RSS feed item URLs.
- **Metadata, accessibility & script hardening**:
  - Remove the hardcoded `data-theme="garden"` attribute on `<html>` so daisyUI's `forest --prefersdark` works with JavaScript disabled; keep the pre-paint inline initializer and client UI module cleanly aligned, fixing the `null` guard in the inline script and removing redundant static `aria-label` mutations.
  - Make fallback social preview image optional so missing default images never emit 404 `og:image`/`twitter:image` tags.
  - Add `<meta name="viewport" content="width=device-width, initial-scale=1" />`, RSS autodiscovery link, and `BlogPosting` JSON-LD when rendering a **Note** detail page.
  - Attach the matching heading `id` to **Note** list headings so `aria-labelledby` resolves cleanly, and assign distinct accessible names to the two disabled `???` destination buttons.
- **Tooling & repository hygiene**:
  - Add `.gitattributes` to normalize line endings to LF.
  - Remove unused icon packs and dead public data files; move dev/build-only packages into `devDependencies`; add `@tailwindcss/typography` to `devDependencies`.
  - Expand Prettier formatting checks to cover TypeScript and Astro configuration files alongside Astro templates and CSS.
  - Synchronize project agent instructions with the refactored architecture, glossary, and ADR 0001.

## Testing Decisions

- **What makes a good test**: Verify externally observable build outputs, rendered HTML/XML/accessibility semantics, and browser visual/interactive behavior rather than internal CSS class names, private helper functions, or file layout.
- **Single top-level seam**: Test through the existing project validation pipeline (`mise run validate`) and the built production output (`dist/` served via `mise run preview`):
  - **Build & static contract checks**: Prettier formatting across all covered file types, strict Astro/TypeScript checks, production build, clean git diff whitespace, and inspection of generated HTML/XML/txt outputs (`rss.xml`, `robots.txt`, canonical and RSS autodiscovery links, `BlogPosting` JSON-LD on **Note** detail pages, absence of 404 `og:image` tags, valid `aria-labelledby` targets, distinct disabled button labels, absence of hardcoded `data-theme` on `<html>`, and `trailingSlash: "never"` URL consistency).
  - **Browser & visual parity checks**: Inspect About, **Notes**, a **Note** detail page, and 404 via `mise run preview` at desktop and mobile widths (`<= 700px` and `<= 420px`) in both **Garden** and **Forest** themes, verifying visual parity, no-JS `prefers-color-scheme: dark`, theme toggle persistence, keyboard focus indicators, `→` hover/focus contrast, and zero horizontal overflow.
- **Prior art**: The repository already uses `mise run validate` and manual multi-viewport browser checks documented in project guidelines as its verification workflow; no separate unit-test harness exists or is needed for this static MPA.

## Out of Scope

- Changing the visual aesthetic, color palette, typography choice, or layout structure of the rendered site.
- Adding Astro `<ClientRouter />` View Transitions or client-side UI frameworks.
- Introducing custom `--color-*` tokens outside classical daisyUI 5 semantic token names.
- Renaming the `/blog` URL path or changing existing **Note** slugs.
- Replacing the two disabled `???` publishing destination placeholders or authoring new **Notes** or social preview images.
- Adding a unit-test framework or low-level component unit tests.
- Modifying or reverting unrelated dirty-worktree changes outside the scope of this refactor.

## Further Notes

- Canonical domain terms are defined in `GLOSSARY.md` (**Note**, **Notes**, **Garden**, **Forest**).
- The classical daisyUI five-hue color mapping trade-off is recorded in ADR 0001 (`docs/adr/0001-daisyui-classical-color-slots.md`).
- Execute implementation on a dedicated branch and keep visual revisions uncommitted until the user explicitly approves the final rendered result.
