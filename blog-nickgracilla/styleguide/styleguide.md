---
title: Style Guide
shortTitle:
description: Every typographic style and content feature on this site, with the Markdown that makes each one.
tags:
date: 2025-02-11
draft: false
cover:
ai: ai-written
ai_note:
excludeSearch: true
unlisted: true
---
This page shows what the site can do, in its own fonts and colors. Each example is followed by the Markdown that produces it, so it doubles as a how-to for writing in Obsidian. Switch between light and dark with the toggle at the top to check both.

The page title is the first-level heading. Sections like the ones below are second-level headings.

## Headings

Headings give a page its outline. The page title is level one and each section is level two, so inside a section you'll use levels three to six.

### Third-level heading, with a [link](https://example.com)

Third-level headings divide a section into topics.

#### Fourth-level heading

Fourth-level headings divide a topic.

##### Fifth-level heading

###### Sixth-level heading

Headings that are long enough to wrap onto several lines should still read as one heading, with comfortable space around them when they fall right after another heading.

### A third-level heading that is long enough to wrap onto more than one line on a phone, to check its spacing

#### A fourth-level heading that is also long enough to wrap onto more than one line on a phone

```markdown
### Third-level heading
#### Fourth-level heading
##### Fifth-level heading
###### Sixth-level heading
```

## Text

Plain paragraphs are set in the body face at a comfortable measure. You can make text **bold** for strong importance, *italic* for emphasis or a title, and write `inline code` for commands and names. A [link to another site](https://example.com) is colored and underlined, and a [link to another note](../colophon/colophon.md) is written as a relative path to the note, which the build turns into the page's address.

```markdown
**bold**, *emphasis*, and `inline code`.
A [link to another site](https://example.com) and a [link to another note](../colophon/colophon.md).
```

### Footnotes

A footnote marks a source or an aside[^source]. Another one can follow[^aside].

[^source]: Footnotes collect at the bottom of the page and link back to where they were mentioned.
[^aside]: They can hold more than a citation.

```markdown
A footnote marks a source or an aside[^source].

[^source]: The note itself goes anywhere in the file, and appears at the bottom.
```

### Rules

A horizontal rule marks a break, such as a change of scene or a new topic within a section.

***

The text above and below the line is separated by it.

```markdown
***
```

## Lists

1. An ordered list numbers its items.
2. This item has a nested list:
   1. Nested items are numbered too.
   2. This one is long enough to show how a wrapped line lines up under its own text, not under the number.
3. The last item.

- An unordered list uses bullets.
- This item has a nested list:
  - A nested bullet.
  - Another, with a [link](https://example.com).
- The last item.

```markdown
1. An ordered list numbers its items.
2. This item has a nested list:
   1. Nested items are numbered too.

- An unordered list uses bullets.
- This item has a nested list:
  - A nested bullet.
```

## Quotes

> Don't communicate by sharing memory, share memory by communicating.<br>
> — <cite>Rob Pike</cite>
>
> A quote can run to more than one paragraph, and may contain a [link](https://example.com) or *emphasis*.

```markdown
> The quoted words.<br>
> — <cite>Who said it</cite>
```

## Tables

| Typeface | Used for | Designer |
| --- | --- | --- |
| Fraunces | Headings | Undercase Type |
| Source Serif 4 | Body text | Frank Grießhammer |
| JetBrains Mono | Code | JetBrains |

```markdown
| Typeface | Used for |
| --- | --- |
| Fraunces | Headings |
```

## Callouts

Callouts set a point apart. There are five kinds. Add a title after the type to name it, or leave it off to use the type's name.

> [!NOTE]
> Useful information that readers should know, even when skimming.

> [!TIP]
> Helpful advice for doing something better or more easily.

> [!IMPORTANT]
> Key information readers need to reach their goal.

> [!WARNING]
> Urgent information that helps readers avoid a problem.

> [!CAUTION]
> A risk or negative outcome of an action.

```markdown
> [!NOTE]
> Useful information that readers should know.

> [!WARNING] A title of your own
> Callouts can have their own titles.
```

### The short answer

Near the top of a how-to post, give people who searched for it the answer first.

> [!TIP] The short answer
> Uninstall Homebrew, install it again, then reinstall your tools.

```markdown
> [!TIP] The short answer
> Uninstall Homebrew, install it again, then reinstall your tools.
```

## Numbered steps

Wrap third-level headings between two marker lines to number them. Obsidian hides the markers.

%% steps %%

### Do the first thing

Each step has a heading and the text under it.

### Do the second thing

Steps can hold anything a post can, such as lists, code and images.

%% /steps %%

````markdown
%% steps %%

### Do the first thing

Each step has a heading and the text under it.

### Do the second thing

%% /steps %%
````

## Code

Code blocks are colored from the site's palette, in light and dark, and have a copy button. Name the language after the opening fence.

```ts
interface Post {
	title: string;
	shortTitle?: string;
}

const listTitle = (post: Post) => post.shortTitle || post.title;
```

```yaml
title: Style Guide
tags:
  - technology/website-development
draft: false
```

```bash
npm run dev
npm run build
```

```html
<article class="post">
  <h1>A title</h1>
</article>
```

````markdown
```ts
const answer: number = 42;
```
````

## Math

Math goes between double dollar signs and is typeset with KaTeX. A single dollar sign stays plain text, so prices like $5 are safe.

$$
e^{i\pi} + 1 = 0
$$

```markdown
$$
e^{i\pi} + 1 = 0
$$
```

## Diagrams

A code block in the `mermaid` language becomes a diagram. It loads only on pages that have one.

```mermaid
flowchart LR
    Write[Write in Obsidian] --> Push[Push to GitHub]
    Push --> Build[Netlify builds]
    Build --> Live[Live site]
```

````markdown
```mermaid
flowchart LR
    Write --> Push --> Build
```
````

## Images

An image in the post's text is rounded and has space around it. Keep every picture in the post's own folder, next to the note: the site makes it a good size for each screen. A missing picture fails the build, and so does a picture anywhere else (`public/`, or on the web).

![A portrait of the author, as an example image](nick-headshot.jpg)

```markdown
![Describe the picture](photo.jpg)
```

## Page properties

Properties go at the top of a note, between `---` lines. Anything not listed here is ignored.

| Property | Effect |
| --- | --- |
| `title`, `date` | Required for posts; pages need only a title |
| `description` | Shown in lists and search engines; otherwise the post's opening is used |
| `shortTitle` | A shorter title for the home page and every list. The post itself, search and feeds keep the full title |
| `tags` | One to three, nested under a section (`technology/astro`). The post shows `#astro`, and the section is its heading on the Topics page. Posts sharing tags are listed as related |
| `cover` | Image above the post and on its card. Name a file in the post's folder |
| `coverFocus` | Where the subject is, so cards crop around it: `top`, `center 20%` or `30% 15%` |
| `favorite` | A number: shown under Highlights on the home page, in that order |
| `draft` | Not published |
| `unlisted` | Published, but not in lists or feeds |
| `excludeSearch` | Left out of search |
| `toc: false` | No table of contents |
| `ai` | How AI was involved in the writing (the levels are below). Blank means Human-written on a post, and no label on a page |
| `ai_note` | One short line shown beside the label |

```yaml
title: Native plantings for Chicago urban parkways
shortTitle: Native plants for urban parkways
description: Once established, native plants thrive without much attention.
tags:
  - garden/gardening
cover: florence.jpg
coverFocus: top
favorite: 4
date: 2023-09-08
draft: false
unlisted: false
excludeSearch: false
toc: false
```

## AI labels

A small label under the date says how AI was involved in the words, not the pictures. It links to the [AI disclosure](../ai/ai.md). This page's label is under its title. Read from the top; the first level that's true is the one to use.

| `ai` | Label | Meaning |
| --- | --- | --- |
| `human-written` | Human-written | I wrote every word; spelling and grammar tools are fine |
| `ai-edited` | AI-edited | I wrote it; AI critiqued, tightened or rewrote some sentences |
| `ai-drafted` | AI-drafted | AI wrote a draft from my notes; I rewrote it |
| `ai-written` | AI-written | AI wrote it on my direction; I reviewed it and stand behind it |

```yaml
ai: ai-edited
ai_note: AI tightened my draft
```
