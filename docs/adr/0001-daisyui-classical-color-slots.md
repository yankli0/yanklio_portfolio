# Use classical daisyUI color tokens for the five-hue terminal palette

The portfolio's **Garden** and **Forest** themes use five distinct ink/highlight hues (amber, sage, terracotta, teal, and brick red), whereas daisyUI 5 exposes three non-neutral brand slots (`primary`, `secondary`, `accent`). We map the five hues strictly onto classical daisyUI tokens — `primary` (amber highlight/hover), `secondary` (sage links, navigation, and theme toggle), `accent` (terracotta metadata, tags, footer, and table headers), `info` (teal section headings and focus rings), and `error` (brick-red note marker arrow, switching to `primary-content` on `primary` hover for contrast) — with matching `neutral` and `warning` definitions, rather than introducing custom `--color-*` variables.

## Considered Options

- **Custom editorial ink tokens (`--color-ink-heading`, `--color-ink-marker`)**: Avoids using `info` and `error` for non-status UI, but adds bespoke token names outside daisyUI's standard vocabulary.
- **Collapse to three brand hues**: Keeps `info` and `error` strictly for status states, but alters the site's established five-hue terminal visual style.

## Consequences

- Every component uses standard daisyUI color utilities (`text-secondary`, `text-accent`, `text-info`, `text-error`, `bg-primary`, `text-primary-content`) with zero custom color tokens.
- Future contributors must not "fix" `info` on headings or `error` on the note marker arrow as accidental status-color misuse; those assignments are intentional.
