---
title: A website redesign? For the new year? Groundbreaking.
description: How I used spec-driven development, Claude Code, and Astro to redesign this site.
tags:
  - technology/website-development
  - work/user-experience
  - technology/astro
date: 2026-12-13
draft: false
cover: cover.png
ai: ai-edited
ai_note:
excludeSearch: false
unlisted: false
shortTitle:
coverFocus:
favorite:
toc:
canonical:
noindex:
---
My [Hugo](https://gohugo.io) installation was broken, again. A [`brew`](https://brew.sh) update for security took my Hugo installation past what the template could handle. And frankly, after I successfully rebuilt my travel blog [Weekend Trip Notes](https://www.weekendtripnotes.com) from Hugo to [Astro](https://astro.build) as an experiment using [OpenSpec](https://openspec.dev) and [Claude Code](https://claude.com/product/claude-code), I was ready to do it again. And as long as I was under the hood, it was high time for a complete redesign: build engine, look and feel, and features. 
## Redesign vision

Frankly, I am the primary user of my site. I want a place that's fun to write and publish in -- frictionless! -- and helps to support my goals of improving my thinking through writing. I also knew I wanted to build some new features on top of what were currently just lists.

My next key users are folks who come to the site, specifically for answers to something. The analytics show they arrive, get their answer, and go. Maybe they are mostly AIs now, I don't know. For these users, I want them to know that they are in the right place, find what they need quickly, and see if it's still current. I'm not optimizing for additional page views or any of that. If a reader got what she came for, great. 

Finally, I wanted to move away from the stark, documentation design of [Hextra](https://github.com/imfing/hextra) and into something warm, something that looks like mine.
## User research

I count visits with [Simple Analytics](https://simpleanalytics.com), which uses no cookies. Looking at the month, most people came from a search engine, mostly Google.

Top pages: 

1. [Bookclub dinner ideas for The Correspondent](../book-club-dinner-ideas-for-the-correspondent/book-club-dinner-ideas-for-the-correspondent.md)
2. [Fix "Bad CPU type in executable" on an M3 MacBook Pro](../fix-bad-cpu-type-in-executable-on-an-m3-macbook-pro/fix-bad-cpu-type-in-executable-on-an-m3-macbook-pro.md)
3. [Master the Reminder app for weekly planning](../master-reminder-app-on-mac/master-reminder-app-on-mac.md)
4. [Samsung killed TV Ambient Mode](../samsung-enshittification/samsung-enshittification.md)
5. [Export Google Maps saved places](../export-google-maps-saved-places/export-google-maps-saved-places.md)

Dinner for a book club, a technical DevOps issue, productivity... people come here for fairly deep writing on obscure topics that interest me. [Export Google Maps saved places](../export-google-maps-saved-places/export-google-maps-saved-places.md) once ranked insanely high.
## Spec Driven Development

Working with Claude Code and driving change with OpenSpec is a new super power I didn't have six months ago. The things I can do in a morning with a hot coffee, would have taken me and a team of designers, producers and engineers weeks just 8 years ago. 

## Farewell, Hugo

Ah, Hugo. I wrote quite a lot on my Hugo site architecture. And the core notion that my content remains in simple Markdown, independent of my site, editable in [Obsidian](https://obsidian.md), still remains. I loved Hextra but its dry documentation look and feel wasn't sparking joy in me.

![The old list of posts: a headline, a callout, and widely spaced titles, each with a "Read more" link](before-post-list.png)

![An old article page, with a table of contents on the right](before-article.png)

## Hello, Astro

I had a working model of how to migrate from Hugo to Astro from my prior rebuild for Weekend Trip Notes. I also was very, very ready to move away from a deep content annoyance: Hugo required that every post be named `index.md`, which made my writing nearly impossible to find in Obsidian. Astro has no such constraints. 

Links remain the same; Hugo shortcodes became plain Markdown. I built in some safeguards, too, so things like missing images or broken links stop the build. 

## Design concepts

With Claude Code, I worked through three mockup concepts, based on a sense of what I write about and "who I am." 

![Workbench mockup: compact monospace labels and a tight list of pinned posts](mockup-workbench.png)
![Trattoria mockup: centered type, an arched portrait, and posts listed like courses on a menu](mockup-trattoria.png)
![Field guide mockup: cream background, a round portrait, and four posts as captioned cards](mockup-field-guide.png)

- **Workbench.** A technical, well-kept notebook: inky tones, monospace details, dense and practical.
- **Trattoria.** A good printed menu: warm white, tomato red, an elegant serif and lots of air.
- **Field guide.** A naturalist's handbook: cream paper, leaf green, serif headings, photos with captions.

And with field guide, a graphic design vocabulary was born. I'd redesign my blog to be a kind of public field guide of my personal notes, on wildly specific things. From the base I iterated multiple times over color, typographic weight, navigation, and more to bring the site to where it is today.

## Type

While I loved the speed of all native fonts, I was ready for a change. I didn't want to load fonts from Google, which tells Google about every visit. So I compared four pairings and chose **[Fraunces](https://github.com/undercasetype/Fraunces)** for headings with **[Source Serif 4](https://github.com/adobe-fonts/source-serif)** for reading, and **[JetBrains Mono](https://www.jetbrains.com/lp/mono/)** for code. The fonts are open source, so the site serves its own. The overall cost adds 180 KB to your first visit.

## Creating a mark

It was high time to create a logo for this site: a mark of my own. I worked through many dozens of iterations, from early concepts to extensive refinements. I tried a leaf, contour lines, a sprig, typographic marks, a footnote asterisk and a trail blaze. This experience was enlightening, in that AIs really have no taste at all. I was constantly nudged towards "choose D" when it was a horrible choice. 

I worked my way to the five-petal lotus over a light underbrace, which represents perseverance and renewal, technical sets and collections. 

![The mark three ways: rust on cream, ember orange on dark brown, and a simpler three-petal version for small sizes](mark.png)

The mark is drawn once, in code, and every icon is made from that drawing. At the size of a browser tab it drops to three petals so it stays readable.

## New features

The rebuild was a chance for me to create some features I've been wanting for a long time. 

### AI tags

Every post now says how AI was involved in its writing, in a small label under the title: Human-written, AI-edited, AI-drafted or AI-written. The [AI disclosure](../../ai/ai.md) explains what each one means.

### Style guide

The [style guide](../../styleguide/styleguide.md) shows everything the site can do, from typefaces and colors to callouts, each with the Markdown that makes it. It doubles as my own how-to for writing in Obsidian.

### Performance metrics

A [statistics page](/stats/) publishes how fast and accessible the site is, measured with [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview). Measuring paid off right away: slimming down images and fonts took the home page from about 11 MB to under half a megabyte on a desktop computer, and the post on native plantings from about 6 MB to about a third of a megabyte.

### Projects

The [Projects](/projects/) page evolved from a list to an interactive board, with a card for each project in a standard Kanban layout. Each project is its own note in Obsidian, where I set the status by hand and link to any writing about it. The ones I mark as featured also appear on the home page.

## After

![The new home page in daylight: a round portrait, an introduction, the latest posts, and highlights with small pictures, on warm paper](after-home-light.png)

![The same home page at night, in dark brown with ember-orange accents](after-home-dark.png)

The home page introduces me, lists my latest writing, offers a few posts I picked, and points to some projects. And the core concept of separating content from design and development -- working in Obsidian, one of the greatest text editing environments ever -- remains. 

It's a forever work in progress, but I'm glad to be tinkering at it. 