---
title: Colophon
description: How this site is made, from type and design to site generator and content management.
date: 2025-02-11
excludeSearch: true
unlisted: true
---
Here's what goes into this site: the tools, techniques and design I use to make it.

## Typography

Everything is set in your device's own sans-serif (San Francisco on Apple devices, Segoe UI on Windows, Roboto on Android), so it reads crisply and loads instantly. Code is set in your device's monospace. The site follows your system's light or dark setting, and remembers if you choose otherwise with the toggle at the top of the page.

## Design

The look grew out of [Hextra](https://github.com/imfing/hextra), a Hugo theme by Xin that served this site well. When I moved to Astro I rebuilt the parts I liked (the quiet navigation, the table of contents, search, callouts and numbered steps) as my own components, so I can change anything I want.

## Words

I write in plain-text Markdown using [Obsidian](https://obsidian.md). Each post is a folder holding one note and its pictures. The Templater plugin starts new posts for me, and a single note holds the sign-off you see at the end of each one.

Links between notes stay exactly as Obsidian writes them. When the site is built, each one is turned into the page's address, and a link to a note that doesn't exist, or isn't published yet, stops the build instead of shipping a broken link. So does a missing picture.

## Generator

This site ran on [Hugo](https://gohugo.io) for years. In late 2026, after one too many upgrades broke it, I rebuilt it in [Astro](https://astro.build), using Claude Code and OpenSpec to guide the work.

These packages build the site:

- [astro](https://www.npmjs.com/package/astro): the static site generator
- [satteri](https://www.npmjs.com/package/satteri) and [@astrojs/markdown-satteri](https://www.npmjs.com/package/@astrojs/markdown-satteri): turn the Markdown notes into pages
- [sharp](https://www.npmjs.com/package/sharp): resizes and compresses photos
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
