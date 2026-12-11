## 1. Pin Hugo locally

- [x] 1.1 (Author) Find the Hugo version in the latest Netlify deploy log; record it in design.md, or record that 0.143.1 is being used
- [x] 1.2 Install that version (extended) with asdf and add `.tool-versions`; verify `asdf exec hugo version` in the repo reports it (plain `hugo` still finds Homebrew's; the author chose not to change the PATH)
- [x] 1.3 Delete the stale `public/` directory (ignored by git), run `hugo`, and verify it exits with no errors
- [x] 1.4 Run `hugo server` and verify home, a post, a tag page, About and search work at <http://localhost:1313>

## 2. Compare with production

- [x] 2.1 Build with the production base URL and compare the sitemap paths with <https://www.nickgracilla.com/sitemap.xml> (93 URLs on 2026-12-11); verify every difference is explained, such as unpublished local content
- [x] 2.2 Save the live sitemap's paths to `openspec/changes/fix-local-hugo/baseline-urls.txt` for the Astro URL check; verify the file lists them all

## 3. Pin Netlify

- [x] 3.1 Add `HUGO_VERSION` to `netlify.toml`, keeping the headers; verify the local build still succeeds
- [x] 3.2 (Author) Commit and push; verify the Netlify deploy succeeds and its log shows the pinned version (first deploy failed on the committed .tool-versions; fixed in d7a211d, which deployed successfully)
