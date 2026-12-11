## 1. Foundations

- [x] 1.1 Create the `redesign` branch, add the three font packages and set the type from design decision 3; verify in a browser that the fonts load and no request leaves the site's domain
- [x] 1.2 Replace the color tokens with the two palettes and drive code highlighting from them; verify both modes render and a script confirms contrast of at least 4.5:1 for text, links and code
- [x] 1.3 Add the background gradient; verify it moves, stops with reduced motion turned on, and doesn't block clicks

## 2. Components

- [x] 2.1 Restyle the header and footer, rename "Blog" to "Writing" and link the site name to `/`; verify all navigation is reachable at phone width
- [x] 2.2 Restyle section labels, callouts, tags, tables, code blocks, search dialog, standalone pages and the 404 page; verify on the style guide page in both modes

## 3. Pages

- [x] 3.1 Add the `favorite` property to the content schema; verify tests cover ordering, an empty value, drafts and unlisted posts
- [x] 3.2 Skip favorite-only commits in "Updated on"; verify with a test and that current posts' dates are unchanged
- [x] 3.3 Build the home page, add the `photo` property to `home/home.md`, and remove the `/` redirect from the Astro config and `public/_redirects`; verify `/` shows the sections in order, with and without favorites
- [x] 3.4 (Author) Choose favorites by adding `favorite: 1`, `2`, `3`… to posts, and edit the introduction in `home/home.md`; verify they appear on the home page
- [x] 3.5 Regroup `/posts/` by year; verify every listed post appears once
- [x] 3.6 Add the collapsed contents list on narrow screens; verify on the MacBook post at phone width
- [x] 3.7 Replace previous/next with related posts; verify with tests for shared tags, ordering and no match

## 4. Documentation

- [x] 4.1 Update `README.md` (the `favorite` property, the short-answer callout, where colors and fonts are set; remove the redesign and home page backlog items, keep logo and phone navigation); verify the instructions match the code
- [x] 4.2 Update the colophon's typography and design sections and its package list; (Author) review
- [x] 4.3 Moved to a separate change: finish the redesign post (final palettes, type, "after" screenshots, author review); it stays a draft until then

## 5. Ship

- [x] 5.1 Run tests, type-check, build and URL check, and screenshot home, post list and two posts at phone and desktop widths in both modes; verify no errors or sideways scrolling
- [ ] 5.2 Push `redesign` and open a pull request (confirm with the author first); verify the Netlify preview builds
- [ ] 5.3 (Author) Review the preview on a phone and a computer and approve
- [ ] 5.4 Merge to `master` and push; verify the live site shows the home page at `/` with no redirect, and the feed and old URLs still work
- [x] 5.5 Add `coverFocus` so cards crop around the subject (3:2 cards, `npm run crops` contact sheet); document it in the README and the redesign post
