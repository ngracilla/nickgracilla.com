## Why

The author wants freedom to design the site, which Hugo and the Hextra theme limit, and is tired of Hugo upgrades breaking the build. Hugo also forces every post to be named `index.md`, which makes articles nearly impossible to find in Obsidian. The earlier Astro migration of weekendtripnotes.com is a working model.

## What Changes

- Replace the Hugo build with Astro on a `try-astro` branch, reading the Obsidian vault in place.
- Rename every post to `posts/<slug>/<slug>.md`; other pages follow the same pattern.
- Rebuild the wanted Hextra features as the site's own components: navbar, footer, search, light/dark toggle, table of contents, tags, prev/next links, "Updated on" date, code highlighting with copy button, callouts, math and Mermaid. The look stays close to today's.
- Add numbered steps, written between `%% steps %%` and `%% /steps %%`.
- Add one sign-off note that appears at the end of every post.
- **BREAKING**: Drop per-post authors. Remove breadcrumbs, cards, comments, the sidebar, multilingual support and `/categories/`.
- Replace all Hugo shortcodes with Markdown.
- Replace the author's Bluesky links with X (@nickgracilla).
- Keep today's URLs and RSS feeds.
- Fail the build on missing images and broken links between notes.
- Rewrite the README, with a backlog, and write a colophon modeled on weekendtripnotes.com's.

Out of scope: deploying, cutover and removing Hugo from `master` (a later `deploy-to-netlify` change), and any redesign.

Depends on `fix-local-hugo` (the comparison baseline) and `migrate-to-github`.

## Capabilities

### New Capabilities
- `content-source`: How the Obsidian vault is read: file layout, frontmatter, Markdown features and build checks.
- `site-theme`: What readers see and can do, including the sign-off.
- `site-pages`: Pages, URLs, feeds, and the colophon.

### Modified Capabilities
(none; no specs exist yet)

## Impact

- New Astro project (`package.json`, `astro.config.mjs`, `src/`). `static/` becomes `public/`, which today is Hugo's ignored output directory, so `.gitignore` changes too.
- Vault content is renamed and edited on the branch. Hugo cannot build the branch; `master` is unaffected.
- The Obsidian Templater template changes.
