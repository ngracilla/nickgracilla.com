## ADDED Requirements

### Requirement: Favorite posts
A post SHALL be marked as a favorite by giving its `favorite` property a number, which sets its position on the home page. Drafts and unlisted posts MUST NOT appear as favorites.

#### Scenario: Marking a post
- **WHEN** the author sets `favorite: 1` on a published post
- **THEN** it appears first on the home page after the next build

#### Scenario: Empty property
- **WHEN** a post has `favorite:` with no value
- **THEN** it is not a favorite and the build succeeds

#### Scenario: Draft favorite
- **WHEN** a draft has a `favorite` number
- **THEN** it does not appear on the published home page
