## Why

The Astro site still looks like the documentation theme it came from. Analytics show who reads it: about seven in ten visitors arrive from a search engine looking for something specific, read one page and leave. The site should answer them well, give everyone else a home page worth landing on, and look like the author's own.

## What Changes

- A new "Field guide" look: warm paper colors in light and dark, a slowly drifting background gradient, Fraunces and Source Serif 4 type, softened titles, and syntax-colored code.
- Fonts are served from the site itself, so readers' browsers contact no font service.
- **BREAKING**: `/` becomes a home page instead of redirecting to `/posts/`. It shows an introduction, the author's favorite posts ("Start here"), the three latest, and topics.
- Favorites are chosen with a `favorite` number in a post's properties.
- The post list at `/posts/` becomes compact and grouped by year.
- Articles get a contents list on phones and related posts.
- **BREAKING**: Previous/next links are removed.
- The navigation label "Blog" becomes "Writing", and the site name links to the home page.
- The redesign blog post (already drafted) is completed with the final choices and screenshots.

Not a goal: getting readers to view a second page.

Out of scope: a new logo and favicon (a separate change), reworking the phone navigation, and publishing the blog post.

## Capabilities

### New Capabilities
(none)

### Modified Capabilities
- `site-theme`: The look, fonts, navigation labels and reading aids change; related posts replace previous/next.
- `site-pages`: The redirect from `/` is replaced by a home page; the post list is grouped by year.
- `content-source`: Posts can be marked as favorites.
- `repository`: The deployed site no longer redirects `/`.

## Impact

- `src/theme/` (styles, header, layouts, lists), `src/pages/` (new home page, post list, article), `src/lib/content/`.
- `astro.config.mjs` and `public/_redirects` (redirect removed; code highlighting colors).
- New dependencies: three open-source font packages.
- Vault: `home/home.md` becomes the home page introduction; chosen posts gain a `favorite` property.
- `README.md` and the colophon describe the new design.
