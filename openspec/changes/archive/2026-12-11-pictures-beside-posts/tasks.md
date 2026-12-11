## 1. Plan the move

- [x] 1.1 Write `scripts/migrate-pictures.mjs` as a dry run by default (finds `/img`, `/uploads` and Cloudinary references in Markdown, HTML, `cover` and `photo`; plans tidy names and per-note copies; checks each web address responds); run it and compare its counts with the inventory (39 local, 24 web, 1 shared, 4 unused); review the plan with the author before writing
- [x] 1.2 Record, from a fresh build, how many pictures each page shows (a small script reading `dist/`), to compare with after

## 2. Move the pictures

- [x] 2.1 Run the migration for `/img` and `/uploads` references (`--write`): files land beside their notes, links and `cover` lines are rewritten; verify the build passes and that the picture counts per page match
- [x] 2.2 Run it for Cloudinary pictures; report any address that no longer responds instead of skipping it; verify the same way
- [x] 2.3 Make the home page `photo` a processed picture (schema and `index.astro`, shown at 112 px for twice the density); verify the home page in light and dark
- [x] 2.4 Run `npm run images` on the new files; delete `public/img` and `public/uploads` and the four unused files (`bolgheri`, `casale`, `villa`, `Arctostaphylos-uva-ursi`); verify nothing under `public/` is a post picture

## 3. Enforce the rule

- [x] 3.1 Extend `vault-check` with the new failures (absolute site path or web address for a picture, `cover` or `photo`; a picture file in `public/` outside the site-files allowlist) and the heavy-picture warnings, shown in build and dev; add tests with fixtures for each case, including that a heavy picture warns but does not fail
- [x] 3.2 Remove the stopgaps: `src/pages/card/`, the string-cover branches in `Cover.astro` and the preview code, `pictureSize`, and the `public/` paths in `scripts/images.mjs` and `check:images`; update the tests that covered them; verify cards, covers, and link previews still build for every post with a cover

## 4. Verify and document

- [x] 4.1 Rebuild and compare the picture count of every page with 1.2; confirm every `src` and `srcset` in `dist/` resolves to a file
- [x] 4.2 Rerun `npm run audit`, rebuild, and confirm the thresholds in `site-performance` still hold (home under 1.5 MB, desktop scores 90 or more, phone performance 80 or more); the stats page shows the new run
- [x] 4.3 Update the README (Pictures section, the `cover` property, the command table), the Templater post template if it mentions images, and the colophon; remove "Move Cloudinary images into the repo" from the backlog; delete the migration script
- [x] 4.4 Run tests, type-check, build and the URL check
