## MODIFIED Requirements

### Requirement: Navigation and footer
Every page SHALL have a navbar with the mark and the site name linking to the home page, Writing, About, Projects, search and the color toggle, and a footer with the copyright, the site's tagline and the main links on one line, and below them a second, differently styled line reading "About this site:" followed by links to the colophon and to the AI disclosure page. Breadcrumbs SHALL NOT be shown.

#### Scenario: Reaching the colophon
- **WHEN** a reader selects Colophon in the footer
- **THEN** the colophon opens

#### Scenario: Reaching the AI disclosure
- **WHEN** a reader selects AI disclosure in the footer
- **THEN** `/ai/` opens

#### Scenario: Small screen
- **WHEN** the site is viewed on a phone
- **THEN** all navigation is reachable

#### Scenario: Going home
- **WHEN** a reader selects the mark or the site name
- **THEN** the home page opens

### Requirement: Post reading aids
A post SHALL show its title, then one line with its date, its "Updated" date and its tags, then its AI badge, then its cover image if it has one, a table of contents unless `toc: false`, and copy buttons on code blocks. The table of contents SHALL be available at every screen width. The posted date SHALL read in long form (April 7, 2023) and the updated date in short form (`Updated 2/22/2025`).

#### Scenario: Updated date
- **WHEN** a post's text was last changed after it was published
- **THEN** "Updated" shows the short date of that change, not the date of the file renaming done by this migration

#### Scenario: Listing and cover settings
- **WHEN** the only change to a post is to its `favorite`, `shortTitle`, `cover`, `coverFocus`, `ai`, `ai_note` or old `categories` property, or to blank lines
- **THEN** its "Updated" date does not change

#### Scenario: Date line
- **WHEN** a post has been updated and has tags
- **THEN** its tags appear on the same line as the dates, and the badge on the line below

#### Scenario: Contents on a phone
- **WHEN** a post with headings is viewed on a phone
- **THEN** a collapsed "On this page" list appears above the article and opens when selected

#### Scenario: Contents on a wide screen
- **WHEN** a post with headings is viewed on a wide screen
- **THEN** the contents list is shown beside the article

## ADDED Requirements

### Requirement: Page updated date
Every content page other than the home page SHALL show "Updated" and a short date under its title: the date its text last changed, from git history, or the note's `date` when git has none. The statistics page SHALL show the date of its latest measurement.

#### Scenario: Reading a page
- **WHEN** a reader opens `/ai/`, `/about/`, `/projects/`, `/resume/`, `/colophon/`, `/styleguide/` or `/stats/`
- **THEN** an "Updated" date appears under the title, above any AI badge

#### Scenario: Home page
- **WHEN** a reader opens the home page
- **THEN** it shows no date
