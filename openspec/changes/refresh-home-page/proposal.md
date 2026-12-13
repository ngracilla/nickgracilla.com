## Why

The home page is mostly "Highlights": on a desktop it is over half the page, and "Lately" starts below the first screen (on a phone, two screens down). The page says nothing about current projects, and it still shows an older photo than the About page.

## What Changes

- The home page reads: introduction, **Lately**, **Highlights**, **Projects**.
- A new "Projects" section shows the projects the author has featured, as rows with title and vision (no status), like "Highlights", each linking to its card on `/projects/`, followed by an "All projects" button. With none featured, the section is left out.
- A project is featured by ticking a new `featured` property on its note. There is no hand-set order: newest start date first, undated last.
- "Highlights" becomes rows, each with a small cover picture, title and description, instead of large cards. Which posts are in it, and their order, do not change.
- The home page shows the About page's photo. The home note's `photo` property and its old picture are removed.
- Changing `featured` does not move any "Updated" date.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `site-pages`: what the home page shows, and in what order.
- `content-source`: project notes gain `featured`; the home note no longer has `photo`.
- `site-performance`: covers in a list are served at the size shown, not card size.

## Impact

- `src/pages/index.astro`; the home page's post card, replaced by a row with a small picture.
- Project content: schema, property list, vault check, `templates/project.md`, and one `featured: false` line added to every project note.
- "Updated" dates (`src/lib/content/updated.ts`), README and style guide.
- `home/home.md` loses `photo`; `home/nick-headshot.jpg` is deleted (the style guide keeps its own copy).
