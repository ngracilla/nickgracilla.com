## 1. Screenshots

- [x] 1.1 Build the site and retake `after-home-light.png` and `after-home-dark.png` under the same names and at the same size as the old ones; verify by viewing each that it shows the current portrait and home page
- [x] 1.2 Retake `after-article-phone.png` from the "Bad CPU type" post at the old size; verify it shows the title and the collapsed "On this page" list above the text

## 2. Corrections to the post

- [x] 2.1 Rewrite the "After" sentences and alt text to match the new screenshots; verify each statement against the pictures, including that related posts appear at the end of an article
- [x] 2.2 Check the "A home page that feels like me" paragraph against the current home page and change only what is wrong; verify against `src/pages/index.astro`
- [x] 2.3 Reword the "short answer" bullet so it does not claim posts have one; verify no published post has a short-answer callout
- [x] 2.4 Correct the cropping section (rows with thumbnails, not cards; automatic cropping not adopted); verify against the home page components and `scripts/crop-preview.mjs`
- [x] 2.5 Measure the font bytes a first visit downloads (home page and one article) and correct "135 to 175 KB" if they differ; record the measured figures in this task. Measured: 179,536 bytes (four font files) on the home page, the "Bad CPU type" post and the groundcover post; now "about 180 KB"
- [x] 2.6 Replace the `tagSlug` code sample with the one in `src/lib/content/format.ts`; verify the two match
- [x] 2.7 Read the whole post once against the current site for anything else no longer true, and list it for the author before changing it

- [x] 2.8 Open the post with the broken Hugo installation and the earlier weekendtripnotes.com rebuild with OpenSpec and Claude Code; verify it states only what the author said

## 3. Wrap up

- [x] 3.1 Reword the README backlog item to "author review and publish"; verify it no longer asks for palette, type or screenshots
- [x] 3.2 Run `npm run build`, `npm test` and `npx astro check`; verify all pass and the post is still `draft: true`
- [x] 3.3 Show the author a diff of the post's wording, sentence by sentence, for review
