---
title: Colophon
description: How this site was built
tags: 
date: 2025-02-11
draft: false
image: 
layout: 
excludeSearch: true
unlisted: true
weight: 50
---
Eventually, this is going to tell the story of the construction of this site.

- Hugo
- Hextra
- Obsidian as my CMS

This is a test from Obsidian on iPad, to be syned with Working Copy on iPad. 

## Work plan

### Things to do

* Displayed tags should do something, no? 
* consider implementing kepano's [Flexoki](https://stephango.com/flexoki)
- Consider cleaning up old meta data with a linter
- Improve mobile navigation, do not include all files
- check content for broken images, links
- consider building a "connect" block at the end of each blog post
- consider building a proper home page
- move netlify configurations to toml file
- run scanner to check for broken images
- Write out the colophon
- Consider icon logo (see shortcodes/Icon documentation)
- Improve hidden pages for XML files
### Done

- git ignore `.obsidian/workspace.json`
- Move mentions to bluesky
- fix all tagging
- uses Templater to create a folder and index.md with YAML, including slug
- upgrade hugo to v0.143.1
- added render-link.html to handle Obsidian linking
- Rebuild site from historic TOML to YAML
- Remap top line pages
- Create an Obsidian `/templates/` directory, and ignore it for Hugo
- Migrate content to page bundles
- Rename content directory
- Implement authors on blog pages, remove hover link on non-link
- Improve your Observatory security scores:
- Sort mobile navigation sensibly, using weight
- Recover header images on blog detail pages

### Will not do

- consider integrating with canny for feedback