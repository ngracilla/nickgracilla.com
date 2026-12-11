---
title: Colophon
description: How this site is made, from type and design to site generator and content management.
date: 2025-02-11
excludeSearch: true
unlisted: true
---
Here's what goes into this site: the tools, techniques and design I use to make it.

## Typography

Headings are set in [Fraunces](https://github.com/undercasetype/Fraunces), a soft old-style serif with some personality. Body text is [Source Serif 4](https://github.com/adobe-fonts/source-serif), made for comfortable reading on screens, and code is in [JetBrains Mono](https://www.jetbrains.com/lp/mono/). All three are open source and served from this site, so your browser never has to ask Google or anyone else for them.

## Design

I think of the site as a field guide: careful detail about something specific. Warm paper and rust by day, embers by night, with a faint wash of color that drifts slowly behind the page (it holds still if your device asks for less motion). The site follows your system's light or dark setting, and remembers if you choose otherwise with the toggle at the top.

It's my own theme. Its first version grew out of [Hextra](https://github.com/imfing/hextra), a Hugo theme by Xin that served this site well.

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

## Hosting and privacy

The site is served by [Netlify](https://www.netlify.com). There are no ads, and visits are counted by [Simple Analytics](https://simpleanalytics.com), which uses no cookies and collects no personal data.

## Photos

Most photos here are mine. Some images, including screenshots, diagrams and a few pictures from other sources, belong to their creators.
