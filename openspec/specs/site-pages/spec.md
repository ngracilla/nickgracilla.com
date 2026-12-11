# site-pages Specification

## Purpose
Defines the site's pages and addresses, so that links and feed subscriptions made to the Hugo site keep working.

## Requirements

### Requirement: Existing URLs keep working
Every URL in the live Hugo sitemap SHALL resolve on the new site, except `/categories/` and tag pages that no published post uses.

#### Scenario: URL check
- **WHEN** the saved list of live URLs is checked against the build
- **THEN** only the listed exceptions are missing

#### Scenario: Punctuation in an old folder name
- **WHEN** a reader opens `/posts/my-fathers-house/`
- **THEN** the post loads

### Requirement: Home redirects to posts
`/` SHALL redirect to `/posts/`, which SHALL show the introduction and the posts, newest first.

#### Scenario: Visiting the home page
- **WHEN** a reader opens the domain
- **THEN** they arrive at the post list

### Requirement: Tag pages
Displayed tags SHALL link to a page listing the posts with that tag.

#### Scenario: Selecting a tag
- **WHEN** a reader selects a tag on a post
- **THEN** they see all listed posts with that tag

### Requirement: Feeds and sitemap
The site SHALL serve an RSS feed at `/posts/index.xml`, a feed for each tag at `/tags/<tag>/index.xml`, and `/sitemap.xml`.

#### Scenario: Existing subscriber
- **WHEN** a feed reader fetches `/posts/index.xml`
- **THEN** it receives a valid feed of published posts

### Requirement: Colophon
The colophon at `/colophon/` SHALL describe how the site is made, with sections on typography, design, words, generator, build, hosting and privacy, and photos.

#### Scenario: Accurate photo credit
- **WHEN** the colophon describes the photos
- **THEN** it does not claim authorship of images the author did not take
