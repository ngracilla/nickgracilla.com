## MODIFIED Requirements

### Requirement: Home page
`/` SHALL show, in order: the introduction written in the vault's home note, with the author's photo from the About note; the three newest listed posts under "Lately", followed by matching small buttons to all posts and to the Topics page; the favorite posts under "Highlights"; and the featured projects under "Projects". It SHALL NOT list every post or any individual topics.

Each featured project SHALL be a row with its title and, if it has one, its vision, and no status. The row SHALL link to that project's card on `/projects/`. Rows SHALL be ordered by newest start date, undated ones last, then by title. A button to all projects SHALL follow them. Each favorite post SHALL be a row with a small picture of its cover, its title and its description.

#### Scenario: Visiting the domain
- **WHEN** a reader opens the domain
- **THEN** they see the home page without being redirected

#### Scenario: Order of the sections
- **WHEN** there are featured projects and favorite posts
- **THEN** the page shows the introduction, "Lately", "Highlights" and "Projects", in that order

#### Scenario: Opening a featured project
- **WHEN** a reader selects a project on the home page, on a wide screen or a phone
- **THEN** `/projects/` opens with that project's card in view

#### Scenario: No featured projects
- **WHEN** no published project is featured
- **THEN** the "Projects" section, button included, is left out

#### Scenario: A finished project that is still featured
- **WHEN** a featured project's status is done or paused
- **THEN** it stays on the home page

#### Scenario: A phone
- **WHEN** `/` is viewed 320 pixels wide
- **THEN** nothing scrolls sideways

#### Scenario: Changing the photo
- **WHEN** the author changes the About note's `photo`
- **THEN** the home page and the About page both show the new picture

#### Scenario: Finding topics
- **WHEN** a reader selects the Topics button under "Lately"
- **THEN** they reach `/tags/`

#### Scenario: Favorites in order
- **WHEN** posts are marked as favorites 1, 2 and 3
- **THEN** "Highlights" shows them in that order, each with its title, description and cover picture

#### Scenario: Favorite without a cover
- **WHEN** a favorite post has no cover image
- **THEN** its row shows a decorative placeholder and lines up with the others

#### Scenario: No favorites
- **WHEN** no post is marked as a favorite
- **THEN** the "Highlights" section is left out
