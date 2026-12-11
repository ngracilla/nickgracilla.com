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

### Requirement: Home page
`/` SHALL show, in order: the introduction written in the vault's home note with the author's photo; the favorite posts under "Highlights"; the three newest listed posts with a link to all posts; and the most used topics, each linking to its tag page. It SHALL NOT list every post.

#### Scenario: Visiting the domain
- **WHEN** a reader opens the domain
- **THEN** they see the home page without being redirected

#### Scenario: Favorites in order
- **WHEN** posts are marked as favorites 1, 2 and 3
- **THEN** "Highlights" shows them in that order, each with its title, description and cover image

#### Scenario: Favorite without a cover
- **WHEN** a favorite post has no cover image
- **THEN** its card shows a decorative placeholder and lines up with the others

#### Scenario: No favorites
- **WHEN** no post is marked as a favorite
- **THEN** the "Highlights" section is left out

### Requirement: Post list by year
`/posts/` SHALL list every listed post, newest first, under a heading for each year, showing each post's month and title.

#### Scenario: Scanning the archive
- **WHEN** a reader opens `/posts/`
- **THEN** all listed posts appear grouped by year
