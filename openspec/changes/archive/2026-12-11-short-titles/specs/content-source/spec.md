## ADDED Requirements

### Requirement: Short titles
A post SHALL accept an optional `shortTitle` property, used only where posts are listed. An empty value MUST be treated as absent.

#### Scenario: Setting a short title
- **WHEN** the author sets `shortTitle: "Illinois groundcovers"` on a post
- **THEN** the build succeeds and the post's full `title` is unchanged

#### Scenario: Empty property
- **WHEN** a post has `shortTitle:` with no value
- **THEN** the post is listed under its full title and the build succeeds

#### Scenario: Not an edit
- **WHEN** the only change to a post is to its `shortTitle` property, including adding it blank
- **THEN** the post's "Updated on" date does not change

### Requirement: New posts start with a blank short title
The Obsidian post template SHALL include an empty `shortTitle` property, and every existing post SHALL carry one, so the property is visible to fill in.

#### Scenario: Starting a post
- **WHEN** the author creates a post from the template
- **THEN** its properties include an empty `shortTitle`
