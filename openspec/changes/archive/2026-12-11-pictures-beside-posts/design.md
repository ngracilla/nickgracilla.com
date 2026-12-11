## Context

Inventory of the vault and `public/` on 2026-12-11:

- 39 pictures under `public/img` and `public/uploads` are referenced from notes (37 posts, `about`, `home`, two in the style guide), always as `/img/...` or `/uploads/...`, including covers whose names contain spaces. Only `nick-headshot.jpg` is used by several notes (home `photo`, about, style guide). Four files in `public/img` are used by no note (`bolgheri.jpeg`, `casale.jpeg`, `villa.jpeg`, `Arctostaphylos-uva-ursi.JPG`).
- 24 pictures are on `res.cloudinary.com`, in 5 posts. One more address in a note is a map-tile template, not a picture.
- Pictures beside a note already work: Astro makes several widths of each, the build fails on a missing one, and `content-source` already says a post has "its images beside it".
- The stopgaps from `site-performance` exist only for the old homes: `/card/<post>.webp`, the string branches in `Cover.astro` and `src/lib/identity/preview.ts`, and `npm run images` / `check:images` walking `public/`.
- `src/lib/markdown/vault-check.ts` already fails the build on a missing local picture, resolving `/img/...` against `public/`. It is the natural place to enforce the rule.
- `home.md`'s `photo` property is a plain path rendered with a raw `<img>`, so it is not processed either.

## Goals / Non-Goals

**Goals:**
- One rule with no exceptions: a picture is a file in the folder of the note that shows it.
- The build enforces it, so a mistake is caught on the iPad or the laptop equally.

**Non-Goals:**
- Changing how pictures are sized or encoded (already done).
- Hosting pictures elsewhere (a CDN or image service).
- Renaming posts or changing any page address. Only picture addresses change.

## Decisions

1. **A one-off migration script, run first as a dry run.** `scripts/migrate-pictures.mjs` reads every note, finds picture references in Markdown (`![](...)`), HTML `<img src>`, and the `cover` and `photo` properties, and for each reference to `/img/`, `/uploads/` or a Cloudinary address: puts a file in that note's folder, then rewrites the reference to the bare file name. Without `--write` it only prints the plan (counts, new names, shared pictures, unreachable web addresses), which is reviewed before anything changes. The script is deleted after use; it stays in git history.
2. **Tidy names.** Lowercase, words separated by hyphens, extension lowercased (`Liceo artistico statale paolo toschi.JPG` becomes `liceo-artistico-statale-paolo-toschi.jpg`), a numeric suffix on a collision in the same folder. This removes `%20` and case problems on the Linux build server. Cloudinary files take the last part of their address as the name.
3. **Shared pictures are copied, one per note.** The rule stays simple (a note's pictures are in its folder). The only current case is the headshot, which is 99 KB.
4. **Links stay in the form Obsidian writes**: relative, `![](photo.jpg)`, and `cover: photo.jpg` (the schema already accepts a bare name). Alt text is untouched.
5. **`photo` on the home page** becomes a processed picture: the schema reads it like `cover` (an image beside the note) and `index.astro` renders it with Astro's `Image` at twice its 112 px.
6. **Cloudinary is included.** The pictures belong to the author's own posts; downloading them is a plain request for a public address and sends nothing about the site. The dry run first checks each address (a HEAD request) and lists any that no longer respond, which are reported to the author, never skipped silently. The downloaded originals can be large, so `npm run images` runs after.
7. **No redirects for old picture addresses** (confirmed by the author: no outside site needs them). Hashed addresses (`/_astro/photo.abc123.webp`) change whenever a file does, so a redirect list would rot. Nothing on the site links to the old addresses after migration. The cost is outside sites that hot-link a picture, or an image search index, losing it.
8. **Enforcement lives in `vault-check`.** New failures, all naming the note or file: a note whose Markdown picture, HTML picture, `cover` or `photo` is an absolute site path (`/...`) or a web address; and any picture file in `public/` outside a short allowlist for site files (the favicon and app icons, `og/`). A new warning list, shown in `astro build` and `astro dev` without failing: pictures beside notes that `npm run images` would shrink (wider than 1600 px, or a heavy full-color PNG), with that command. The warning uses the script's own rule, so it never points at a file the script would leave alone. The existing "missing picture" failure stays.
9. **Remove the stopgaps.** Delete `src/pages/card/`, the string branches in `Cover.astro` and `previewFor`/`localCoverFile` (a cover is now always a file beside the note; remote covers are rejected by the check), `pictureSize`, and the `public/` paths in `scripts/images.mjs`, which keeps only the vault. Tests that covered the removed paths are removed or rewritten.
10. **Verify by comparison.** Before migrating, record for each page how many pictures it shows (from the built HTML); after, the counts must match and every `src` and `srcset` in `dist/` must resolve to a file. Then rerun Lighthouse and the stats page: the home page, the wild ginger post and the herb garden post must still meet the performance thresholds.

## Risks / Trade-offs

- A migration that rewrites about 40 notes could break a link. Mitigated by the dry run, per-page picture counts, the build's missing-picture check, and git (one commit to revert).
- Some Cloudinary pictures may be gone (it was a former employer's account). The dry run finds out before any change; those posts then need a decision from the author.
- The repository gains the Cloudinary originals (shrunk to 1600 px, an estimated 5–10 MB); the old `public/` copies leave the working tree but remain in history.
- Failing the build on `/img/...` means an old habit (or an old note pasted in) breaks the deploy until fixed. That is the point, and the message says how to fix it.
- Lowercasing a name changes a picture's address only, which no one else uses (Decision 7).

## Migration Plan

Dry run and review; run for `public/` pictures; run for Cloudinary; shrink with `npm run images`; delete `public/img` and `public/uploads`; add the check and remove the stopgaps; compare page by page; rerun the audit; document. Rollback is reverting the commit.

## Open Questions

(none) Decided by the author: the four unused `public/img` files (`bolgheri`, `casale`, `villa`, `Arctostaphylos-uva-ursi`) are dropped, recoverable from git history; and no outside site depends on the old picture addresses, so no redirects are made.
