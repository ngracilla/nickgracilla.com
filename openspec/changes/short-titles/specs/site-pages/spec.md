## ADDED Requirements

### Requirement: Short titles in lists
Every list of posts (the home page "Highlights" and "Lately", `/posts/`, tag pages and "Related") SHALL show a post's short title if it has one, and its full title otherwise. Each listed title SHALL link to the post.

#### Scenario: Post with a short title
- **WHEN** a post has a short title
- **THEN** every list shows the short title and links to the post

#### Scenario: Post without a short title
- **WHEN** a post has no short title
- **THEN** every list shows its full title

#### Scenario: Full title elsewhere
- **WHEN** a post has a short title
- **THEN** its own page heading, the browser tab, search results and feeds still use the full title
