# site-theme Specification

## Purpose
Defines what readers see and can do on the site: navigation, reading aids, and the sign-off that closes every post.

## Requirements

### Requirement: Navigation and footer
Every page SHALL have a navbar with Blog, About, Projects, search and the color toggle, and a footer with the copyright and a link to the colophon. Breadcrumbs SHALL NOT be shown.

#### Scenario: Reaching the colophon
- **WHEN** a reader selects Colophon in the footer
- **THEN** the colophon opens

#### Scenario: Small screen
- **WHEN** the site is viewed on a phone
- **THEN** all navigation is reachable

### Requirement: Search
Readers SHALL be able to search post and page text.

#### Scenario: Finding a post
- **WHEN** a reader searches for a word that appears in a post's body
- **THEN** the post is among the results

### Requirement: Light and dark
The site SHALL follow the system color setting, offer a toggle, remember the choice, and not flash the other theme while loading.

#### Scenario: Returning reader
- **WHEN** a reader who chose dark loads a page
- **THEN** it is dark from the first paint

### Requirement: Post reading aids
A post SHALL show its title, date, tags, "Updated on" date, cover image if it has one, a table of contents unless `toc: false`, copy buttons on code blocks, and links to the previous and next posts.

#### Scenario: Updated date
- **WHEN** a post's text was last changed after it was published
- **THEN** "Updated on" shows the date of that change, not the date of the file renaming done by this migration

### Requirement: Universal sign-off
Every post SHALL end with the content of a single sign-off note in the vault. Pages other than posts SHALL NOT show it.

#### Scenario: Editing the sign-off
- **WHEN** the author edits the sign-off note and builds
- **THEN** every post shows the new text

#### Scenario: Social link
- **WHEN** a reader follows the sign-off's social link
- **THEN** it opens `https://x.com/nickgracilla`

### Requirement: Privacy-friendly analytics
Pages SHALL keep counting visits with Simple Analytics.

#### Scenario: Built page
- **WHEN** a production page is inspected
- **THEN** it loads the Simple Analytics script
