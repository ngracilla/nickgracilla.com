## Why

The footer mostly repeats the header, mixes the copyright and tagline with navigation on one row, and wraps badly on a phone. Its job is narrower: the copyright, the site's technical pages, and the brand through the tagline.

## What Changes

- The footer becomes two lines, left-aligned with the reading column: the tagline, in italic and slightly larger, and below it "© <year> Nick Gracilla · Colophon · AI disclosure · Statistics".
- Writing, About and Projects leave the footer; they stay in the header.
- The "About this site:" line goes. There is no mark in the footer.
- Statistics returns to the footer.
- Topics leaves the footer. Until the primary navigation redesign gives it a place, the `/tags/` list has no link; each post's tags still open their topic pages.
- On a phone, the lines wrap without leaving a word or a separator stranded.

## Capabilities

### New Capabilities

None.

### Modified Capabilities
- `site-theme`: what the footer holds and how it is laid out.
- `site-pages`: the statistics page is linked from the footer as well as the colophon.

## Impact

- `src/theme/components/Footer.astro`, `src/site/site.config.ts` (footer links), `src/theme/config.ts` (comment).
- Out of scope: the header, the phone navigation, and where Topics ends up.
