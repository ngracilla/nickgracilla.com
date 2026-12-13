## Why

The style guide shows every typographic style and content feature, but not the colors. There is no one place to see them in both modes, what each is for, or which accents exist beside the link rust.

## What Changes

- A "Colors" section in the style guide: each color as a swatch in light and in dark, with its value and what it is used for, grouped (surfaces and text, accents, callouts, code, background wash, statistics gauges).
- The note says which colors to show and what each is for, in a `colors` block. The build fills in the swatches and values from the stylesheet, so no value is typed twice.
- Tests fail if a color in the stylesheet is missing from the guide; the build fails if the guide names one that does not exist.
- The statistics gauge colors move from the statistics page into the stylesheet with the others. They look the same.
- The guide is regrouped into four parts, and explains how the page background works.
- Numbered steps also number fourth-level headings, so steps can sit inside a section.
- The backlog item leaves the README.

## Capabilities

### New Capabilities

None.

### Modified Capabilities
- `style-guide`: it also shows the color system.
- `content-source`: steps may be fourth-level headings.

## Impact

- Content: `blog-nickgracilla/styleguide/styleguide.md`.
- Code: a Markdown plugin for the `colors` block, swatch styles, `src/theme/styles/tokens.css`, `src/pages/stats.astro`, tests.
- Docs: README.
- No color changes.
