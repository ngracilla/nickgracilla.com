# nickgracilla.com

- hosting: netlify.com (sso with gitlab/nick.gracilla@gmail.com)
- analytics: beamanalytics.io
- repo: https://gitlab.com/nkg-projects/www.nickgracilla.com
- DNS: Netlify DNS
- domain name registrar: name.com

## Hextra features

- excludeSearch: [true|false] / exclude from search index
- unlisted: [true|false] / exclude from list view
- linkTitle: a YAML front matter field that defines a short alt title for links and navigation

## Migrate to Obsidian: actions completed

- uses Templater to create a folder and index.md with YAML, including slug
- upgrade hugo to v0.143.1
- merged repo
- added render-link.html to handle Obsidian linking
- Rebuild site from historic TOML to YAML
- Remap roop pages pages
- Open in Obsidian
- Build an Obsidian template
- Create an Obsidian `/templates/` directory, and ignore it for Hugo
- Migrate content to page bundles
- Rename content directory
- Branched repo

## Need to do

- fix all tagging
- clean up old meta data, probably with linter

## Hextra migration: next steps

- Improve mobile navigation, do not include all files
- check content for broken images, links
- consider building a "connect" block at the end of each blog post
- consider integrating with canny for feedback
- consider building a proper home page
- move netlify configurations to toml file
- run scanner to check for broken images
- Write out the colophon
- Consider icon logo (see shortcodes/Icon documentation)
- Improve hidden pages for XML files
- ✅ Implement authors on blog pages, remove hover link on non-link
- ✅ Improve your Observatory security scores:
- ✅ Sort mobile navigation sensibly, using weight
- ✅ Recover header images on blog detail pages
