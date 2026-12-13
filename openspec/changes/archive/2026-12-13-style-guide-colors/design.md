## Context

Colors are CSS variables in `src/theme/styles/tokens.css`: light on `:root`, dark on `:root[data-theme='dark']`. Three gauge colors are defined apart, in `stats.astro`. The style guide is a vault note rendered by the same Markdown pipeline as posts.

## Goals / Non-Goals

**Goals:** one view of the palette in both modes that cannot fall out of step with the stylesheet.
**Non-goals:** changing any color; contrast ratios; editing colors from Obsidian.

## Decisions

- **A fenced block in the note**, one color a line:

  ````markdown
  ```colors
  --link: Links, section labels
  --sage: The AI label's meter
  ```
  ````

  Each group is its own block under its own heading. It reads sensibly in Obsidian, and the words stay in the note. Rejected: a table with hex values typed in, which drifts; a component outside the vault, which moves content out of it.
- **The plugin reads `tokens.css`** and writes, for each line, both swatches, both values and the use. A variable that only refers to others (`var(…)`, `color-mix(…)`) is drawn from that mode's values and shows its formula.
- **Gauge colors move to `tokens.css`** so there is one place to look.
- **The test reads both files:** every variable in `tokens.css` whose value is a color appears in a `colors` block.

## Risks

- Astro keeps rendered Markdown, so while `npm run dev` is running a changed color may not reach the guide until restart. A build always starts fresh.
- The plugin understands the two rules as written now; splitting the palette across more files would need it updated. The test would fail and show this.
