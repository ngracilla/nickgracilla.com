## ADDED Requirements

### Requirement: Field guide look
The site SHALL use its own "Field guide" design, with a warm light palette and a warm dark palette, serif headings and body text, softened title color, and section labels in small capitals.

#### Scenario: Light and dark palettes
- **WHEN** a reader views the same page in light and in dark
- **THEN** each uses its own warm palette and all text, links and code remain readable (contrast of at least 4.5 to 1 for body text, links and code)

#### Scenario: Syntax-colored code
- **WHEN** a post has a code block with a stated language
- **THEN** its parts are colored from the active palette

### Requirement: Background gradient
Pages SHALL have a subtle background gradient that drifts slowly, stronger in dark than in light.

#### Scenario: Reduced motion
- **WHEN** the reader's device asks for reduced motion
- **THEN** the gradient does not move

#### Scenario: Reading is unaffected
- **WHEN** the gradient moves
- **THEN** page content does not shift, and links and text remain selectable and clickable

### Requirement: Self-hosted fonts
All fonts SHALL be served from the site's own address.

#### Scenario: Loading a page
- **WHEN** a page is loaded
- **THEN** no request for a font or font stylesheet goes to another domain

#### Scenario: Any device
- **WHEN** the site is viewed on a non-Apple device
- **THEN** it shows the same typefaces as on a Mac

### Requirement: Related posts
A post SHALL show up to three other listed posts that share a tag with it, those sharing the most tags first. It MUST NOT show unrelated posts to fill the space.

#### Scenario: Shared tags
- **WHEN** a post shares tags with other posts
- **THEN** they are listed after the article

#### Scenario: Nothing related
- **WHEN** no other listed post shares a tag
- **THEN** no related section appears

## MODIFIED Requirements

### Requirement: Navigation and footer
Every page SHALL have a navbar with the site name linking to the home page, Writing, About, Projects, search and the color toggle, and a footer with the copyright and a link to the colophon. Breadcrumbs SHALL NOT be shown.

#### Scenario: Reaching the colophon
- **WHEN** a reader selects Colophon in the footer
- **THEN** the colophon opens

#### Scenario: Small screen
- **WHEN** the site is viewed on a phone
- **THEN** all navigation is reachable

#### Scenario: Going home
- **WHEN** a reader selects the site name
- **THEN** the home page opens

### Requirement: Post reading aids
A post SHALL show its title, date, tags, "Updated on" date, cover image if it has one, a table of contents unless `toc: false`, and copy buttons on code blocks. The table of contents SHALL be available at every screen width.

#### Scenario: Updated date
- **WHEN** a post's text was last changed after it was published
- **THEN** "Updated on" shows the date of that change, not the date of the file renaming done by this migration

#### Scenario: Marking a favorite
- **WHEN** the only change to a post is to its `favorite` property
- **THEN** its "Updated on" date does not change

#### Scenario: Contents on a phone
- **WHEN** a post with headings is viewed on a phone
- **THEN** a collapsed "On this page" list appears above the article and opens when selected

#### Scenario: Contents on a wide screen
- **WHEN** a post with headings is viewed on a wide screen
- **THEN** the contents list is shown beside the article
