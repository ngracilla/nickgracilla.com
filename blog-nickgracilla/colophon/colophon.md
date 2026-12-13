---
title: Colophon
shortTitle:
description: How this site is made, from type and design to site generator and content management.
tags:
date: 2025-02-11
draft: false
cover:
ai: ai-written
ai_note:
excludeSearch: true
unlisted: true
coverFocus:
favorite:
toc:
canonical:
noindex:
---
Here's what goes into this site: the tools, techniques and design I use to make it.

## Typography

Three typefaces, each chosen for a job. All are open source (SIL Open Font License) and served from this site, so your browser never has to ask Google or anyone else for them.

**Headings: [Fraunces](https://github.com/undercasetype/Fraunces).** Designed by Phaedra Charles and Flora Lucas at Undercase Type, with variable-font engineering by Stephen Nixon, and released in 2020 with support from Google Fonts. It's an "old-style soft-serif" in the spirit of the warm, slightly chubby display faces that were everywhere in the 1970s and had earlier roots in the 1910s and 1920s, such as Windsor, Goudy Old Style, Souvenir and Cooper. The name nods to Fraunces Tavern in New York. What makes it useful is that it's a variable font with axes for weight, optical size, softness and "wonk" (quirky leaning forms in letters like n, m and h). The headings here use its softer end and a medium weight of 525, which is why they feel friendly and don't look severe.

**Body text: [Source Serif 4](https://github.com/adobe-fonts/source-serif).** Designed by Frank Grießhammer at Adobe, first released in 2014 as Source Serif Pro, as a companion to Paul D. Hunt's Source Sans. Its roots are in the 18th-century transitional types of Pierre-Simon Fournier, a Paris punchcutter and type theorist, with the crispness and contrast of that era made sturdy for screens. Version 4 (2021) added an optical size axis, so the letters subtly adjust for caption, text, subhead and display sizes. At 18 pixels it reads like a good paperback.

**Code: [JetBrains Mono](https://www.jetbrains.com/lp/mono/).** Designed by Philipp Nurullin and Konstantin Bulenkov at JetBrains and released in 2020. It was made for people who read code for hours: a tall x-height so letters stay large without widening the column, simple shapes that keep similar characters (1, l and I; 0 and O) distinct, and each character kept to a strict width. It's a deliberately plain counterweight to the more expressive headings.

Together they're a classic pairing: a character-rich face for display, a quiet one for long reading, and a purpose-built one for code.

### The type scale

Sizes grow in steady steps of about one-fifth (a "minor third" scale), starting from the 18-pixel body text, so each heading is clearly bigger than the level below it without any jarring jumps:

| Level | Size | Notes |
| --- | --- | --- |
| Page title (h1) | 38 px, 30 px on a phone | Deliberately a little larger than the scale predicts |
| Section (h2) | 26 px | With a double rule beneath |
| Topic (h3) | 22 px | |
| Sub-topic (h4) | 18 px | The same size as body text, set apart by a bolder weight |
| h5 and h6 | 18 px and 16 px | Small-capital labels, rarely used |
| Body text | 18 px | Line height 1.65 |
| Code | 14 px in blocks, 15 px inline | Sized so an 80-character line fits without scrolling |
| Footnotes | 14 px | Smaller than body text, never smaller than code blocks |

Other choices follow common practice for reading on screens. Lines run about 55 to 60 characters, inside the 45 to 75 that readers find comfortable. Body text has generous line spacing, headings are set tighter at 1.25, and every heading has more space above than below, so it clearly belongs to the text that follows. The [style guide](../styleguide/styleguide.md) shows every level in use.

## Design

I redesigned this site in December 2026 around the concept of a field guide: deep details on specific topics. Warm paper and rust by day, embers by night, with a faint wash of color that drifts slowly behind the page (it holds still if your device asks for less motion). The site follows your system’s light or dark setting, and remembers if you choose otherwise with the toggle at the top.

This redesign grew from [Hextra](https://github.com/imfing/hextra), a Hugo theme by Xin that served this site well in its past incarnations.

Every typographic style and writing feature the site offers is shown on the [style guide](../styleguide/styleguide.md).

### The mark

The mark is a lotus: five petals, one at the center and a fan on each side, held by an underbrace, the curly bracket turned on its side. Programmers use a brace to open a block; mathematicians to gather things into a set. A field guide does the same. It gathers specific things under one heading. The lotus stands for perseverance and renewal. It is drawn in code, so it takes the site's colors by day and night, and below 32 pixels it drops to three petals so it stays legible in a browser tab.

## Words

I write in plain-text Markdown using [Obsidian](https://obsidian.md). Each post is a folder holding one note and its pictures. The Templater plugin starts new posts for me, and a single note holds the sign-off you see at the end of each one.

Links between notes stay exactly as Obsidian writes them. When the site is built, each one is turned into the page's address, and a link to a note that doesn't exist, or isn't published yet, stops the build instead of shipping a broken link. So does a missing picture.

## Generator

This site ran on [Hugo](https://gohugo.io) for years. In late 2026, after one too many upgrades broke it, I rebuilt it in [Astro](https://astro.build), using Claude Code and OpenSpec to guide the work.

These packages build the site:

- [astro](https://www.npmjs.com/package/astro): the static site generator
- [satteri](https://www.npmjs.com/package/satteri) and [@astrojs/markdown-satteri](https://www.npmjs.com/package/@astrojs/markdown-satteri): turn the Markdown notes into pages
- [sharp](https://www.npmjs.com/package/sharp): resizes and compresses photos
- [@fontsource-variable/fraunces](https://www.npmjs.com/package/@fontsource-variable/fraunces), [source-serif-4](https://www.npmjs.com/package/@fontsource-variable/source-serif-4) and [jetbrains-mono](https://www.npmjs.com/package/@fontsource-variable/jetbrains-mono): the typefaces
- [pagefind](https://www.npmjs.com/package/pagefind): search, with no server behind it
- [katex](https://www.npmjs.com/package/katex): typesets math
- [mermaid](https://www.npmjs.com/package/mermaid): draws diagrams
- [@astrojs/rss](https://www.npmjs.com/package/@astrojs/rss): the RSS feeds
- [github-slugger](https://www.npmjs.com/package/github-slugger) and [js-yaml](https://www.npmjs.com/package/js-yaml): help check links and note properties

And these help develop it:

- [vitest](https://www.npmjs.com/package/vitest): tests
- [playwright](https://www.npmjs.com/package/playwright): checks in a real browser
- [typescript](https://www.npmjs.com/package/typescript) and [@astrojs/check](https://www.npmjs.com/package/@astrojs/check): type checking

## Build

The site is plain HTML, generated ahead of time. When I publish, Astro reads the Obsidian vault directly, colors the code samples, typesets the math and writes out static pages. Your browser only runs a few small scripts: search, the theme toggle, copy buttons and, on pages that have them, diagrams. The source is on [GitHub](https://github.com/ngracilla/nickgracilla.com).

## Optimization

I keep the site light: pictures are sized for where they appear, only the letters I use are downloaded as fonts, and the math stylesheet loads only on pages that have math. I check this with [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview), and the results, before and after, are on the [statistics page](/stats/).

## Hosting and privacy

The site is served by [Netlify](https://www.netlify.com). There are no ads, and visits are counted by [Simple Analytics](https://simpleanalytics.com), which uses no cookies and collects no personal data.

## Photos

Most photos here are mine. Some images, including screenshots, diagrams and a few pictures from other sources, belong to their creators.
