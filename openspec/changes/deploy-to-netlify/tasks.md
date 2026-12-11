## 1. Prepare the branch

- [x] 1.1 Set the build command, publish folder and Node version in `netlify.toml` and remove `HUGO_VERSION`, keeping the headers; verify `npm run build` succeeds and writes `dist/`
- [x] 1.2 Remove `hugo.yaml`, `go.mod`, `go.sum`, `archetypes/`, `i18n/`, `layouts/` and the Hugo lines in `.gitignore`; verify tests, `npm run check`, build and `npm run check:urls` pass from a fresh clone

## 2. Preview

- [ ] 2.1 Push `try-astro` and open a pull request to `master` (confirm with the author first); verify the Netlify deploy preview builds and the live site is unchanged
- [ ] 2.2 Check the preview's `/` redirect, 404, security headers, every URL in the old sitemap, search and images; verify all match the `repository` and `site-pages` specs
- [ ] 2.3 Check "Updated on" dates on the preview against design decision 5, fixing a shallow checkout if found; verify both sample posts show their old dates
- [ ] 2.4 Count analytics scripts in the preview's HTML as loaded in a browser; verify exactly one
- [ ] 2.5 (Author) Look through the preview on a phone and a computer and approve the cutover

## 3. Cut over

- [ ] 3.1 Tag the current `master` as `last-hugo`, fast-forward `master` to `try-astro` and push both; verify the Netlify production deploy succeeds and the pull request shows as merged
- [ ] 3.2 Repeat the checks from 2.2–2.4 on https://www.nickgracilla.com; verify all pass
- [ ] 3.3 Run `/posts/index.xml` through an online feed validator; verify it passes
- [ ] 3.4 (Author) In the Netlify dashboard, update the build command to `npm run build` and publish folder to `dist`, and turn off the Simple Analytics extension if it adds a second script; verify a following deploy succeeds

## 4. Wrap up

- [ ] 4.1 Update `README.md`: remove the "Not live yet" note and the RSS and analytics backlog items; verify no instruction still refers to running Hugo
- [ ] 4.2 Push the README update and delete the `try-astro` branch locally and on GitHub; verify the deploy succeeds and only `master` remains
