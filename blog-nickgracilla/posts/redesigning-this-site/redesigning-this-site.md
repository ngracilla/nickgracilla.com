---
title: Redesigning this site for people who came for one thing
description: What my analytics told me about who reads this site, what I decided to optimize for, and how I chose a new look.
tags:
  - technology/website-development
  - work/user-experience
  - technology/astro
date: 2026-12-11
draft: true
cover:
ai: ai-drafted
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
I recently moved this site from Hugo to Astro. The move kept the old look on purpose: change the engine first, then the paint. Now it's time for the paint.

Before choosing colors, I wanted to know who I'm designing for.

## What the analytics said

I count visits with [Simple Analytics](https://simpleanalytics.com), which uses no cookies. Here's the month from November 12 to December 11, 2026:

| | |
| --- | --- |
| Visitors | 616 |
| Pageviews | 727 |
| Average time on page | 40 seconds |

Where people came from:

| Source | Visitors |
| --- | --- |
| Google | 390 |
| Direct | 166 |
| DuckDuckGo | 25 |
| Yahoo | 11 |
| Bing | 9 |
| Yandex | 6 |

About seven in ten came from a search engine, and the average visitor saw barely more than one page.

And what they read:

| Post | Views |
| --- | --- |
| [Bookclub dinner ideas for The Correspondent](../book-club-dinner-ideas-for-the-correspondent/book-club-dinner-ideas-for-the-correspondent.md) | 184 |
| [Fix "Bad CPU type in executable" on an M3 MacBook Pro](../fix-bad-cpu-type-in-executable-on-an-m3-macbook-pro/fix-bad-cpu-type-in-executable-on-an-m3-macbook-pro.md) | 70 |
| [Master the Reminder app for weekly planning](../master-reminder-app-on-mac/master-reminder-app-on-mac.md) | 65 |
| The list of all posts | 62 |
| [Samsung killed TV Ambient Mode](../samsung-enshittification/samsung-enshittification.md) | 62 |
| [Export Google Maps saved places](../export-google-maps-saved-places/export-google-maps-saved-places.md) | 51 |
| [Native plantings for Chicago urban parkways](../illinois-native-groundcover-plants/illinois-native-groundcover-plants.md) | 50 |
| [Common names of fish in Italian](../common-names-of-fish-in-italian/common-names-of-fish-in-italian.md) | 27 |
| [Six video resources for Italian diction training](../resources-for-italian-diction-training/resources-for-italian-diction-training.md) | 26 |
| [Master new terminology with Obsidian Bases](../lexicons-with-obsidian-bases/lexicons-with-obsidian-bases.md) | 14 |

Dinner for a book club, a stubborn laptop, what to plant between the sidewalk and the street. People come here looking for deep information about something obscure.

## What I'm optimizing for

**The searcher gets a good answer.** Someone with a specific question should be able to tell they're in the right place, find the part they need, and see whether it's still current. That means:

- a short answer near the top of how-to posts
- a table of contents that works on a phone (on the old site it disappeared on small screens)
- related posts, when there's something related

**What I'm not optimizing for:** a second pageview. If you got what you came for, wonderful. Related posts are there to be useful, not to keep you here.

**A home page that feels like me.** Few visitors see it, and I still want it to be good. It will introduce me, show a handful of posts that I've picked by hand, and list only the most recent ones. No endless scroll of everything I've ever written, and no "most popular" list assembled by a script.

**It should look like mine.** And clearly different from my other site, [Weekend Trip Notes](https://www.weekendtripnotes.com).

## Where I started

Clean, quiet, and recognizably a documentation theme.

![The old list of posts: a headline, a callout, and widely spaced titles, each with a "Read more" link](before-post-list.png)

![An old article page, with a table of contents on the right](before-article.png)

![The old list of posts on a phone, where the headline takes three lines](before-phone.png)

## Three directions

I mocked up the same home page three ways.

### Field guide

A naturalist's handbook: cream paper, leaf green, serif headings, photos with captions.

![Field guide mockup: cream background, a round portrait, and four posts as captioned cards](mockup-field-guide.png)

### Trattoria

A good printed menu: warm white, tomato red, an elegant serif and lots of air.

![Trattoria mockup: centered type, an arched portrait, and posts listed like courses on a menu](mockup-trattoria.png)

### Workbench

A well-kept notebook: inky tones, monospace details, dense and practical.

![Workbench mockup: compact monospace labels and a tight list of pinned posts](mockup-workbench.png)

## What I chose

**Field guide.** A field guide is careful detail about something specific, which is what people come here for, whether it's a groundcover, a fish or an error message. It also gives my photos the most room.

Trattoria had the most personality, but my favorite posts took up a whole screen and the photos disappeared. Workbench got to the answer fastest, but it could have been anyone's developer blog.

![The Field guide direction on a phone, with the short answer and table of contents above the article](mockup-field-guide-phone.png)

## Colors

The first mockup's cream was too strong. I wanted something paler, with a very subtle gradient that moves. I tried four palettes for daytime and four for night, and ended up with a matching pair:

| | Day: Prairie | Night: Embers |
| --- | --- | --- |
| Paper | `#fcfaf5` | `#1a1512` |
| Ink | `#2e261d` | `#ede4d8` |
| Accent | `#9a4a24` rust | `#eaa675` ember orange |
| Gradient strength | 30% | 60% |

The gradient takes 24 seconds to drift one way, slow enough that you only notice it if you look away and back. If your device asks for reduced motion, it holds still. It's stronger at night because it's harder to see there.

## Type

I compared four pairings and chose **Fraunces** for headings with **Source Serif 4** for reading, and **JetBrains Mono** for code. Then the titles looked too black, so I softened them: a lighter weight, warmed with some of the rust, and faded slightly into the page.

I didn't want to load fonts from Google, which would tell Google about every visit. The fonts are open source, so the site serves its own. They add somewhere around 135 to 175 KB to your first visit.

## Cropping photos without cutting off heads

The first version of the home page cards cut my mom's head off. The cards show a wide strip of each cover, and the browser's default is to crop around the middle. That is fine for a landscape, and bad for a person standing in a portrait-shaped photo.

I looked for a way to crop intelligently and compared the options on real covers from this blog:

![The same photos cropped five ways: center, top, bottom, left and right, plus an automatic pick](crop-options.png)

- **Center** is the default, and it is the one that failed.
- **Top** keeps heads in snapshots of people, but cuts the tops off buildings and portraits taken close up.
- **Automatic** (an image library's guess at the most interesting part, which favors skin tones and detail) kept faces in my tests, but it is a guess, and it needs an image-processing step I'm saving for the optimization work.

No single rule won, so I did two things. The cards use a taller 3:2 shape, which crops less to begin with. And each post can say where its subject is, with a `coverFocus` property: `top`, `center 20%`, or `30% 15%`. A small script, `npm run crops -- <post>`, writes a contact sheet like the one above so I can pick by eye. For the herb garden post, `coverFocus: top` was enough.

The lesson: the computer can't tell which part of a photo matters to me, but it can show me the options quickly.

## Tags

My tags had grown by accident: twenty of them in one flat list, two that meant nearly the same thing, mixed capitals, and seven posts with none at all. I wanted two levels, a section and a subject, without filling in two properties on every post.

Obsidian already does this with **nested tags**. A slash puts one tag under another, so a single tag carries both levels:

```yaml
tags:
  - technology/website-development
  - technology/AI
```

The section is only there to group things. A post shows `#ai`, not `#technology/ai`, the address is `/tags/ai/`, and the [Topics](/tags/) page is where the sections appear, as headings. Short addresses meant that most existing topic pages and feeds kept working.

### How it works in Astro

The notes are the only list of tags. There is nothing to keep in step: the Topics page is built from whatever the posts say. The part before the slash becomes the section, and the part after it becomes the name, so typing `DevOps` or `AI` with capitals is all it takes to have the site spell them that way. The address is the same part in lowercase:

```ts
const tagSlug = (tag: string) => tag.split('/').filter(Boolean).at(-1)!.toLowerCase();

const properName = (part: string) => {
	const words = part.replace(/-/g, ' ');
	return words.charAt(0).toUpperCase() + words.slice(1);
};
```

A tag written without a slash, like `travel`, is its own section. A check that runs with the build warns me about a post with no tags, or a tag I filed two different ways. It warns rather than fails, because a slip in a tag shouldn't stop me publishing. The one thing it can't catch is a typo, which simply shows up as a new topic.

## After

The home page introduces me, offers a few posts I picked, and stops.

![The new home page in daylight: a round portrait, an introduction, and favorite posts as cards on warm paper](after-home-light.png)

![The same home page at night, in dark brown with ember-orange accents](after-home-dark.png)

On a phone, someone searching for that Mac error now gets the title and a list of what's on the page before the story starts. At the end, related posts appear if there are any.

![An article on a phone, with a collapsed "On this page" list above the text](after-article-phone.png)
