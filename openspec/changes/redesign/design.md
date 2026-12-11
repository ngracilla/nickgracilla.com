## Context

- The theme is `src/theme/`: color and size tokens in `styles/tokens.css`, a side table of contents that is hidden below 75rem (`layouts/WithToc.astro`), previous/next links in `src/pages/posts/[id].astro`.
- `/` redirects through `astro.config.mjs` and `public/_redirects`. `home/home.md` is the introduction above the post list.
- "Updated on" comes from the newest git commit touching a post, so adding a property to a post would count as an update.
- The look was chosen from mockups during exploration. They were temporary files, so every value needed is recorded here. Screenshots are in `blog-nickgracilla/posts/redesigning-this-site/`.
- Pushing to `master` deploys.

## Goals / Non-Goals

**Goals:**
- Match the chosen mockup's colors and type exactly.
- A searcher on a phone sees the title, any short answer and the contents list before the body.

**Non-Goals:**
- Increasing pageviews per visitor.
- A logo, favicon or new phone navigation.

## Decisions

### 1. Palettes as tokens

| Token | Light ("Prairie") | Dark ("Embers") |
| --- | --- | --- |
| background | `#fcfaf5` | `#1a1512` |
| card | `#fffdf9` | `#231d18` |
| text | `#2e261d` | `#ede4d8` |
| soft text | `#6a5c4c` | `#b9a999` |
| accent and links | `#9a4a24` | `#eaa675` |
| rules | `#e6dccb` | `#3d3229` |
| code background | `#f5efe2` | `#241d17` |
| gradient 1 / 2 / 3 | `#f3d3a8` `#cfd8bb` `#efc4ad` | `#52301c` `#34391f` `#4a2620` |
| code: function | `#9a4a24` | `#eaa675` |
| code: string | `#556b2f` | `#b9cc8a` |
| code: keyword, errors | `#7a4b7a` | `#d6a3d6` |
| code: comment, punctuation | `#78695a` | `#a1917f` |
| code: constant, parameter | `#805f00` | `#e5c07b` |

Code highlighting switches from the two GitHub themes to Shiki's CSS-variables theme, so these tokens drive it.

### 2. Gradient in CSS only
A fixed layer behind the page (`body::before`, `inset: -25vmax`, `pointer-events: none`) with three radial gradients:

- `40vmax 35vmax at 28% 26%`, color 1, fading out at 70%
- `38vmax 40vmax at 74% 36%`, color 2
- `45vmax 35vmax at 50% 76%`, color 3

Opacity 0.3 in light, 0.6 in dark. It animates only `transform` (cheap to draw): 24s, ease-in-out, alternating, from none, through `translate(7vmax,-4vmax) rotate(12deg) scale(1.1)`, to `translate(-6vmax,6vmax) rotate(-10deg) scale(.96)`. No animation under `prefers-reduced-motion`; hidden in print.
- *Alternative: a canvas or script.* More battery for the same effect.

### 3. Type

- Headings and site name: Fraunces. Body: Source Serif 4. Code: JetBrains Mono.
- Body 18px, line height 1.65.
- Titles (h1–h3, site name): weight 525, color `color-mix(in srgb, var(--bg) 10%, color-mix(in srgb, var(--accent) 35%, var(--text)))`.
- Section labels ("Start here", "Lately", "Related"): small capitals, letter-spaced, accent color, double rule beneath.

Fonts come from the `@fontsource-variable` packages, so the build copies them into the site. All are under the Open Font License.
- *Alternative: Google Fonts.* Rejected by the author for privacy.

### 4. Field guide details
Cards: card background, 1px rule, a small offset shadow; cover image on top. Portrait: round, with a card-colored ring. The "not found" page, tags, search dialog, callouts and standalone pages take the same tokens.

### 5. Home page
The introduction is the body of `home/home.md`, with a `photo` property naming the portrait. Favorites show title, `description` and `cover`. Topics are the eight most used tags. The sitemap already lists `/`.

### 6. Favorites don't count as updates
When finding a post's last update, skip commits whose only change to that file is to `favorite:` lines, in addition to the commits already ignored.
- *Alternative: list such commits by hand.* The author would have to remember it every time.
- *Alternative: keep favorites in a separate note.* The author chose a property on the post.

### 7. Related posts by shared tags
Rank listed posts by the number of tags shared, then newest first; take three. Computed at build time.

### 8. Short answer is an ordinary callout
`> [!TIP] The short answer` near the top of a post, styled as a bordered box. No new syntax; the README documents the habit.

### 9. Contents on phones
Below the existing breakpoint, show the same headings in a closed `<details>` above the article.

### 10. Preview before deploying
Build on a `redesign` branch and open a pull request for a Netlify preview, as for the migration.

## Risks / Trade-offs

- [Fonts add about 200 KB and text may shift as they load] → Latin subsets only, `font-display: swap`, and preload the two text fonts.
- [A moving gradient drains battery or distracts] → Transform-only animation; off for reduced motion.
- [Gradient lowers contrast] → It is faint; check contrast against the strongest gradient color, not just the plain background.
- [Few posts have tags in common, so "Related" is rarely shown] → Acceptable by design; the author can add tags to popular posts.
