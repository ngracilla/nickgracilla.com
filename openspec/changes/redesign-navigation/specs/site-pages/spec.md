## REMOVED Requirements

### Requirement: Topics link on the archive
**Reason**: The view switch replaces the link.
**Migration**: `/posts/` still leads to `/tags/`, through "By topic".

## MODIFIED Requirements

### Requirement: Tag pages
Displayed tags SHALL link to a page listing the posts with that tag. The Topics page SHALL be the "By topic" view of Writing: headed "Writing", titled "Topics" in the browser, and divided into sections, sections and tags each in alphabetical order, with each tag's post count. The Topics page and the topic pages SHALL show each tag's name as the notes write it.

#### Scenario: Selecting a tag
- **WHEN** a reader selects a tag on a post
- **THEN** they see all listed posts with that tag

#### Scenario: Sections
- **WHEN** a reader opens `/tags/`
- **THEN** tags appear under their section's heading

#### Scenario: Names with capitals
- **WHEN** a reader sees the AI topic on the Topics page or opens its page
- **THEN** it reads "AI"

## ADDED Requirements

### Requirement: Two views of writing
`/posts/` and `/tags/` SHALL each show the same switch under the heading, with "By date" and "By topic", marking the one being viewed.

#### Scenario: Browsing by topic
- **WHEN** a reader on `/posts/` selects "By topic"
- **THEN** `/tags/` opens with "By topic" marked

#### Scenario: Back to dates
- **WHEN** a reader on `/tags/` selects "By date"
- **THEN** `/posts/` opens with "By date" marked
