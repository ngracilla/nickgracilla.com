## ADDED Requirements

### Requirement: Home page
`/` SHALL show, in order: the introduction written in the vault's home note with the author's photo; the favorite posts under "Start here"; the three newest listed posts with a link to all posts; and the most used topics, each linking to its tag page. It SHALL NOT list every post.

#### Scenario: Visiting the domain
- **WHEN** a reader opens the domain
- **THEN** they see the home page without being redirected

#### Scenario: Favorites in order
- **WHEN** posts are marked as favorites 1, 2 and 3
- **THEN** "Start here" shows them in that order, each with its title, description and cover image

#### Scenario: Favorite without a cover
- **WHEN** a favorite post has no cover image
- **THEN** its card shows a decorative placeholder and lines up with the others

#### Scenario: No favorites
- **WHEN** no post is marked as a favorite
- **THEN** the "Start here" section is left out

### Requirement: Post list by year
`/posts/` SHALL list every listed post, newest first, under a heading for each year, showing each post's month and title.

#### Scenario: Scanning the archive
- **WHEN** a reader opens `/posts/`
- **THEN** all listed posts appear grouped by year

## REMOVED Requirements

### Requirement: Home redirects to posts
**Reason**: Replaced by a home page.
**Migration**: The post list stays at `/posts/`, so existing links and the feed are unaffected.
