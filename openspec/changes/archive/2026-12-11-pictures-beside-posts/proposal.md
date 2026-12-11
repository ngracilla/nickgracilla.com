## Why

Pictures live in four places and only one is optimized. Astro resizes pictures it can see beside a note; pictures under `public/img` and `public/uploads` (39 files, written as `/img/...`) and 24 pictures on Cloudinary (in 5 posts) are served as they are. That is why the home page weighed 10.9 MB until the stopgaps in `site-performance`: a script that shrinks `public/` files in place and an endpoint that makes card-size copies of `/img/...` covers. It also makes the author's job confusing: where does a new picture go? One rule, enforced, answers that.

## What Changes

- **Move every picture beside the post that uses it.** The 39 `public/` pictures and the 24 Cloudinary pictures are placed in their posts' folders (pages like Home and About get their own folder copy), file names tidied to lowercase with hyphens, and the notes' links and `cover` / `photo` properties rewritten to match. A picture used by several notes is copied to each (only `nick-headshot.jpg`).
- **Remove the old homes.** `public/img` and `public/uploads` are deleted once nothing refers to them. Four files there that no note uses (`bolgheri`, `casale`, `villa`, `Arctostaphylos-uva-ursi`) are dropped; they remain in git history.
- **Enforce the rule in the build.** The build fails, naming the note, if a note points at `/img/...`, `/uploads/...` or a picture on the web, or if `public/` contains post pictures. A picture wider than 1600 px (or a heavy full-color PNG) produces a warning, not a failure, so an iPad upload can never block publishing.
- **Remove the stopgaps** that only existed for the old homes: the `/card/<post>.webp` endpoint and the string-cover branches of the cover and link-preview code. Cards use Astro's sizing like every other cover.
- **Keep `npm run images`**, now for the vault only (it shrinks originals wider than 1600 px), and `npm run check:images`.
- README, Obsidian template and colophon updated to the one rule.

Not changed: how Astro sizes pictures (responsive widths, WebP), the link-preview images, the statistics page (which will be re-run to show the result).

**BREAKING:** the old picture addresses (`/img/...`, `/uploads/...`) stop working. Pages that used them are updated, and nothing in the site links to them; outside sites that hot-link a picture, or a search engine's image index, would see a missing picture. The author has confirmed no outside site needs supporting, so no redirects are made.

## Capabilities

### New Capabilities
(none)

### Modified Capabilities
- `content-source`: pictures live beside their posts and nowhere else; the build enforces it.
- `site-performance`: all post pictures are sized by the build, and the "old addresses keep working" promise is withdrawn for pictures.

## Impact

- `blog-nickgracilla/`: about 60 pictures added beside posts; about 40 notes edited (links and `cover` lines); `about/`, `home/` and `styleguide/` gain a copy of the headshot.
- `public/img/` and `public/uploads/` deleted.
- Code: `src/lib/markdown/vault-check.ts` (new rules), `src/pages/card/` removed, `Cover.astro`, `src/lib/identity/preview.ts`, `scripts/images.mjs`, `src/content.config.ts` comments, tests.
- New one-off script to migrate (kept in the change, deleted after use). Downloads from Cloudinary (public picture URLs only; nothing about the site or author is sent).
- `README.md`, the Templater post template, and the colophon's text about pictures.
- The "Move Cloudinary images into the repo" backlog item is absorbed and removed.
