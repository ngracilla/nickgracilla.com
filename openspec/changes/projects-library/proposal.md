## Why

The Projects page is one note holding fourteen projects. Updating one means editing a long page, and it has gone stale. As a small library, each project is its own note that the author keeps up and visitors read along.

## What Changes

- A project is a new kind of note: a plain file under `projects/`, with a status set by hand, optional start and end dates, and links to posts chosen by hand.
- A project's theme is the folder its note sits in, such as `projects/culinary/baking/`. Moving the note re-files it.
- `/projects/` shows projects as cards, grouped by status, with filtering by theme.
- An Obsidian template creates a project.
- The fourteen projects on the current page become notes, with their wording kept.
- Not included: a page per project, pictures on projects, and any link between projects and the writing topics.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `content-source`: project notes, their properties, themes and post links.
- `site-pages`: the Projects page is a library of cards.

## Impact

- `blog-nickgracilla/projects/`, a new `blog-nickgracilla/templates/project.md`
- `src/content.config.ts`, `src/lib/content/`, `src/lib/markdown/vault-check.ts`
- A new `/projects/` page in place of the generic page for it, and a card component
- `README.md`
- `/projects/` keeps its address.
