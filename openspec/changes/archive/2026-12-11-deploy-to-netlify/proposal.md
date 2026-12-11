## Why

The Astro site is finished on the `try-astro` branch, but readers still get the Hugo site, and the repository carries both. This change puts Astro live without a gap, then retires Hugo.

## What Changes

- Tell Netlify, in `netlify.toml`, how to build the Astro site, so the settings travel with the branch and `master` keeps building Hugo until the cutover.
- Push `try-astro` and open a pull request, to get a Netlify preview of the exact site that will go live.
- Check the preview: pages and old URLs, redirect, 404, security headers, search, "Updated on" dates, and that visits are counted once.
- **BREAKING**: Remove Hugo and Hextra files from the repository. Hugo can no longer build `master` after the cutover; the old site stays available in git history under a tag.
- Cut over by fast-forwarding `master`, then check the live site, including the RSS feed in an online validator.
- Update the README: the site is live, and the finished backlog items are removed.

Out of scope: any redesign, a real home page, publishing from the iPad (all in the backlog).

## Capabilities

### New Capabilities
(none)

### Modified Capabilities
- `repository`: Adds requirements for how the site is built and served: build settings kept in the repository, serving behavior preserved, accurate "Updated on" dates in the deployed site, and visits counted once.

## Impact

- `netlify.toml`; removal of `hugo.yaml`, `go.mod`, `go.sum`, `archetypes/`, `i18n/`, `layouts/`; `.gitignore` and `README.md`.
- GitHub: a pushed branch, a pull request, a tag, and an updated `master`.
- Netlify: a deploy preview, then a production deploy. Some settings can only be checked or changed by the author in the Netlify dashboard.
- Other clones of the repository (such as the iPad) need to pull after the cutover.
