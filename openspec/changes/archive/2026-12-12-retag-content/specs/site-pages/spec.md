## ADDED Requirements

### Requirement: Topics link on the archive
The `/posts/` page SHALL show a highlighted link to the Topics page above its first year of posts.

#### Scenario: Browsing by topic
- **WHEN** a reader opens `/posts/`
- **THEN** a small highlighted link beside the title leads to `/tags/`

## MODIFIED Requirements

### Requirement: Tag pages
Displayed tags SHALL link to a page listing the posts with that tag. The Topics page SHALL be titled "Topics" and divided into sections, sections and tags each in alphabetical order, with each tag's post count. The Topics page, the topic pages and the home page's topic list SHALL show each tag's name as the notes write it.

#### Scenario: Selecting a tag
- **WHEN** a reader selects a tag on a post
- **THEN** they see all listed posts with that tag

#### Scenario: Sections
- **WHEN** a reader opens `/tags/`
- **THEN** tags appear under their section's heading

#### Scenario: Names with capitals
- **WHEN** a reader sees the AI topic on the home page or opens its page
- **THEN** it reads "AI"
