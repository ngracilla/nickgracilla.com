# nickgracilla.com

- hosting: Netlify
- analytics: simpleanalytics.com
- DNS: Netlify DNS
- domain name registrar: name.com

Code is MIT-licensed (`LICENSE`); posts and photos are all rights reserved (`CONTENT-LICENSE.md`).

## Running locally

`asdf exec hugo server`, then open <http://localhost:1313/posts/>. Plain `hugo` may run a newer version that can't build this site.

On a new machine, first run `asdf plugin add hugo https://github.com/NeoHsu/asdf-hugo.git`, `asdf install hugo extended_0.147.7` and `asdf set hugo extended_0.147.7`. The `.tool-versions` file this creates stays out of git, because Netlify can't read it; Netlify's version is set in `netlify.toml`.

## Backlog

- **Fix the empty RSS feed.** `/posts/index.xml` contains no posts. The Astro migration is planned to fix this.
- **A real home page (in Astro).** `/` is a nearly blank "Nick's site" page that only works because Netlify redirects it to `/posts/`; running locally, there is no redirect.
- **Validate publishing from the iPad.** Point Working Copy (and any other clones) at the GitHub repository, then check that a test edit deploys.

## Hextra features

- excludeSearch: [true|false] / exclude from search index
- unlisted: [true|false] / exclude from list view
- linkTitle: a YAML front matter field that defines a short alt title for links and navigation

A simple test change from Working Copy on iPad.
