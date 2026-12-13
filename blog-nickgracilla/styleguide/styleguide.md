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
coverFocus:
favorite:
toc:
canonical:
noindex:
---
This page shows what the site can do, in its own fonts and colors. It is in four parts: the design, writing in standard Markdown, the extras beyond it, and the properties of a note. Examples are followed by the Markdown that produces them, so it doubles as a how-to for writing in Obsidian. Switch between light and dark with the toggle at the top to check both.

## Design

### Typefaces

The site serves its own fonts, so readers contact no font service.

| Typeface | Used for | Designer |
| --- | --- | --- |
| Fraunces | Headings | Undercase Type |
| Source Serif 4 | Body text | Frank Grießhammer |
| JetBrains Mono | Code | JetBrains |

Fraunces is a warm, soft serif with character, for display. Source Serif 4 stays quiet through long reading. JetBrains Mono keeps similar characters, such as 1, l and I, easy to tell apart. The colophon tells [the story of each face and the type scale](../colophon/colophon.md#Typography).

### Colors

The site has two palettes, Prairie by day and Embers by night. Each color is shown in both, with its value and what it is for. A color that is worked out from others shows its formula. The words come from this note, and the swatches from the site's stylesheet.

#### Page background

Every page sits on two layers.

1. **The base** is one solid color, `--bg`.
2. **The wash** is three soft round patches of color over the base: one upper left, one upper right and one lower middle. Each fades to nothing at its edge, so they blend into the page and into each other.

The wash sits behind everything and stays put while you scroll. It drifts, turns and swells very slowly, then eases back the way it came. It is drawn larger than the screen, so its edges never show. It holds still if your device asks for less motion, and it is left off printed pages. It is stronger by night than by day, so that it can be seen against the dark base.

What sits on top changes how much of it shows:

- **Text** sits straight on it. Tests check that body text, quieter text and links stay readable where each patch is strongest.
- **Cards, callouts and code** have solid backgrounds, which cover it.
- **The header bar** is mostly the page color and blurs what is behind it, so the wash shows through faintly.

The three patches:

```colors
--glow-1: Upper left
--glow-2: Upper right
--glow-3: Lower middle
```

#### Surfaces and text

```colors
--bg: The page
--card: Cards, callouts and dialogs
--bg-soft: Code, form fields and small buttons
--border: Rules and outlines
--text: Body text
--text-soft: Quieter text: quotes, navigation, footer, captions
--text-faint: Dates, tags and other small details
--title: Titles and headings
--nav-bg: The header bar, which lets the page show through
```

#### Accents

```colors
--link: Links, section labels and the mark
--idea: Project ideas
--sage: The AI label's meter
```

#### Callout colors

The tip and icon callouts use the link color.

```colors
--callout-note: Note
--callout-warning: Warning
--callout-caution: Caution
--callout-important: Important
```

#### Syntax colors

```colors
--astro-code-foreground: Plain code
--astro-code-background: Behind code blocks
--astro-code-token-keyword: Keywords
--astro-code-token-function: Function names
--astro-code-token-string: Strings
--astro-code-token-string-expression: Strings inside expressions
--astro-code-token-constant: Constants
--astro-code-token-parameter: Parameters
--astro-code-token-comment: Comments
--astro-code-token-punctuation: Punctuation
--astro-code-token-link: Links in code
```

#### Score rings

Used on the statistics page.

```colors
--good: A score of 90 or more, and an active project
--ok: A score of 50 to 89
--bad: A score below 50
```

A block lists one color a line, as its name in the stylesheet and what it is for:

````markdown
```colors
--link: Links, section labels and the mark
--sage: The AI label's meter
```
````

## Writing

### Headings

Headings give a page its outline. The page title above is level one, and levels two to six are shown here. These examples are left out of the table of contents.

<h2>Second-level heading</h2>

Second-level headings divide a page into its main parts.

<h3>Third-level heading, with a <a href="https://example.com">link</a></h3>

Third-level headings divide a part into sections.

<h4>Fourth-level heading</h4>

Fourth-level headings divide a section into topics.

<h5>Fifth-level heading</h5>

<h6>Sixth-level heading</h6>

Headings that are long enough to wrap onto several lines should still read as one heading, with comfortable space around them when they fall right after another heading.

<h3>A third-level heading that is long enough to wrap onto more than one line on a phone, to check its spacing</h3>

<h4>A fourth-level heading that is also long enough to wrap onto more than one line on a phone</h4>

```markdown
## Second-level heading
### Third-level heading
#### Fourth-level heading
##### Fifth-level heading
###### Sixth-level heading
```

### Text and links

Plain paragraphs are set in the body face at a comfortable measure. You can make text **bold** for strong importance, *italic* for emphasis or a title, and write `inline code` for commands and names. A [link to another site](https://example.com) is colored and underlined, and a [link to another note](../colophon/colophon.md) is written as a relative path to the note, which the build turns into the page's address.

```markdown
**bold**, *emphasis*, and `inline code`.
A [link to another site](https://example.com) and a [link to another note](../colophon/colophon.md).
```

### Lists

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

### Quotes

> Don't communicate by sharing memory, share memory by communicating.<br>
> — <cite>Rob Pike</cite>
>
> A quote can run to more than one paragraph, and may contain a [link](https://example.com) or *emphasis*.

```markdown
> The quoted words.<br>
> — <cite>Who said it</cite>
```

### Tables

A table needs a header row and the line of dashes beneath it.

| Plant | Light | Blooms |
| --- | --- | --- |
| Wild ginger | Shade | April |
| Columbine | Part shade | May |
| Prairie dropseed | Sun | August |

```markdown
| Plant | Light |
| --- | --- |
| Wild ginger | Shade |
```

### Code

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

### Images

An image in the post's text is rounded and has space around it. Keep every picture in the post's own folder, next to the note: the site makes it a good size for each screen. A missing picture fails the build, and so does a picture anywhere else (`public/`, or on the web).

![A portrait of the author, as an example image](nick-headshot.jpg)

```markdown
![Describe the picture](photo.jpg)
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

## Extras

These go beyond standard Markdown.

### Callouts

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

#### The short answer

Near the top of a how-to post, give people who searched for it the answer first.

> [!TIP] The short answer
> Uninstall Homebrew, install it again, then reinstall your tools.

```markdown
> [!TIP] The short answer
> Uninstall Homebrew, install it again, then reinstall your tools.
```

### Numbered steps

Wrap headings between two marker lines to number them. Obsidian hides the markers.

- **Third-level headings** (`###`) are numbered. Use them in a post whose steps are its main sections.
- **Fourth-level headings** (`####`) are numbered when the block has no third-level ones. Use them when the steps belong to a third-level section, so the table of contents shows them under it.

Don't mix the two as steps: if a block has any third-level heading, only those are numbered. The example below is inside a third-level section, so it uses fourth-level headings.

%% steps %%

#### Do the first thing

Each step has a heading and the text under it.

#### Do the second thing

Steps can hold anything a post can, such as lists, code and images.

%% /steps %%

````markdown
%% steps %%

#### Do the first thing

Each step has a heading and the text under it.

#### Do the second thing

%% /steps %%
````

### Math

Math goes between double dollar signs and is typeset with KaTeX. A single dollar sign stays plain text, so prices like $5 are safe.

$$
e^{i\pi} + 1 = 0
$$

```markdown
$$
e^{i\pi} + 1 = 0
$$
```

### Diagrams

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

## Note properties

### Page properties

Properties go at the top of a note, between `---` lines. Anything not listed here is ignored.

| Property | Effect |
| --- | --- |
| `title`, `date` | Required for posts; pages need only a title |
| `description` | Shown in lists and search engines; otherwise the post's opening is used |
| `shortTitle` | A shorter title for the home page and every list. The post itself, search and feeds keep the full title |
| `tags` | One to three, nested under a section (`technology/astro`). The post shows `#astro`, and the section is its heading on the Topics page. Posts sharing tags are listed as related |
| `cover` | Image above the post, and beside it under Highlights if it's a favorite. Name a file in the post's folder |
| `coverFocus` | Where the subject is, so small pictures crop around it: `top`, `center 20%` or `30% 15%` |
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

### AI labels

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

### Projects

Each project on the [Projects page](../projects/projects.md) is its own note. To start one, use the "project" template in Obsidian. It asks for a name and a theme folder.

**The folder is the theme.** A note at `projects/culinary/baking/sourdough.md` shows as Culinary / Baking, and readers filter by those folders. To re-file a project, drag its note to another folder. Hyphens in a folder name show as spaces.

```yaml
title: Home Automation
vision: A house I can talk to.
status: active
start: 2024-01-15
end:
posts:
  - "[[home-automation-part-1-requirements]]"
featured: false
draft: false
```

Write the description below the properties. The card shows the title, then the vision, then the description.

| Property | Effect |
| --- | --- |
| `title` | The card's heading, with your capitals and punctuation |
| `vision` | A line or two on what the project is for, set large under the title. Blank shows nothing |
| `status` | `idea`, `active`, `paused` or `done`, set by hand. The page lists them in the order Ideas, Active, Done, Paused. Blank or anything else counts as `idea` |
| `start`, `end` | Optional dates, shown as month and year. They don't change the status |
| `posts` | Posts to list on the card. Type `[[` and pick the post; keep the quotes |
| `featured` | Tick to show the title and vision on the home page. It stays until you untick it; newest start date comes first |
| `draft` | Not published |

A few rules:

- File names must be different, even in different folders.
- A project holds text only. Put pictures in a post and list it in `posts`.
- A link in `posts` to a post that doesn't exist stops the build. A draft or unlisted post is left off the card.
- The text at the top of the page comes from `projects/projects.md`.

