## Why

On a phone the header takes two rows, or three on the narrowest screens, shows a keyboard hint a phone cannot use, and scrolls away. Topics has no place in the navigation. A fourth link, Ideas, is coming.

## What Changes

- Writing has two views, **By date** (`/posts/`) and **By topic** (`/tags/`), with the same switch at the top of each. It replaces the "Topics" button on the Writing page.
- On a phone the header is one row: mark and name, a search icon and a menu button. The menu holds Writing, Projects, About and light/dark.
- On a phone the header slides away as you scroll down and returns as you scroll up.
- The links are ordered Writing, Projects, About. Ideas will sit between Projects and About: Writing, Projects, Ideas, About.
- The desktop header otherwise looks as it does now and has room for Ideas.
- The backlog item leaves the README.

## Capabilities

### New Capabilities

None.

### Modified Capabilities
- `site-theme`: the phone header.
- `site-pages`: Writing's two views.

## Impact

- Code: `site.config.ts`, `Header.astro`, `Search.astro`, `ThemeToggle.astro`, `posts/index.astro`, `tags/index.astro`, a new view switch.
- Docs: README.
- Addresses do not change. The home page's "Topics" button stays. No "Updated" date moves.
- Not included: the Ideas section and its link.
