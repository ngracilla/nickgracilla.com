## 1. Setup

- [x] 1.1 Create the `try-astro` branch and an Astro project beside the Hugo files; verify `npm run dev` serves a page
- [x] 1.2 Delete the ignored `public/` output, move `static/` to `public/`, and ignore `dist/` instead of `public/`; verify `git status` shows the images as moved, not lost
- [x] 1.3 Spike callouts, math, Mermaid and steps in Sätteri; record the processor decision in design.md with a sample page showing all four

## 2. Content

- [ ] 2.1 Rename posts and pages per design decision 2 and fix links between them; verify no `index.md` remains and the commit is renames and link fixes only
- [ ] 2.2 Record the migration commits for the "Updated on" ignore list; verify the list contains the rename commit
- [ ] 2.3 Replace all shortcodes with Markdown; verify a search for `{{<` and `{{%` finds only examples inside code blocks
- [ ] 2.4 Remove author fields and `slug`; verify a search finds none in frontmatter
- [ ] 2.5 Replace Bluesky with X on About and remove post-ending Bluesky sentences; (Author) review the diff
- [ ] 2.6 (Author) Supply or drop the four missing images; verify the image check passes
- [ ] 2.7 Update the Templater template; (Author) create a test post in Obsidian and verify its path and fields

## 3. Content loading and checks

- [ ] 3.1 Define collections and a forgiving schema for the vault; verify all content loads and a post without a title fails by name
- [ ] 3.2 Port the note-link, missing-image and one-file-per-folder checks with tests; verify each fails on a scratch example
- [ ] 3.3 Add callouts, math, Mermaid and steps with tests, including an unclosed steps marker; verify on the style guide page

## 4. Theme

- [ ] 4.1 Base layout with navbar, footer, color tokens, light/dark toggle and analytics; verify at phone and desktop widths with no theme flash
- [ ] 4.2 Post layout with date, tags, cover, table of contents, code copy and prev/next; compare with local Hugo
- [ ] 4.3 "Updated on" date; verify a post untouched since before the migration shows its old date
- [ ] 4.4 Add the sign-off note and show it on posts only; verify an edit appears on every post

## 5. Pages and URLs

- [ ] 5.1 Post list with introduction, standalone pages, tag pages, 404 and the `/` redirect; verify drafts and unlisted posts behave per spec
- [ ] 5.2 RSS feeds and sitemap; verify `/posts/index.xml` passes a feed validator
- [ ] 5.3 Pagefind search; verify a body-text search and that excluded posts don't appear
- [ ] 5.4 Add a URL check against `baseline-urls.txt`; verify only the allowed exceptions are missing

## 6. Documentation

- [ ] 6.1 Rewrite `README.md`: running the site, writing in Obsidian (including steps and the sign-off), code layout, no private account details; verify each command works
- [ ] 6.2 Extend the README's existing Backlog, keeping the real home page item and removing the RSS item once the feed works; move in the open items from the current colophon: Flexoki colors, metadata cleanup, logo/icon, mobile navigation; plus redesign and moving Cloudinary images into the repo
- [ ] 6.3 Write the colophon, modeled on <https://www.weekendtripnotes.com/colophon/>, describing what was actually built and crediting Hextra; (Author) review, including photo credits
- [ ] 6.4 Update `LICENSE` / `CONTENT-LICENSE.md` paths for the new layout; verify they name existing folders

## 7. Verification

- [ ] 7.1 Run tests, `astro check` and a production build; verify all pass
- [ ] 7.2 Screenshot key pages from `astro preview` and local Hugo at phone and desktop widths, light and dark; (Author) sign off
