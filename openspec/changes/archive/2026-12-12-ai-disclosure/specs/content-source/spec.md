## ADDED Requirements

### Requirement: AI label properties
A post or page SHALL accept an optional `ai` property (one of the four levels) and an optional `ai_note` property (one short line). Empty values MUST be treated as absent. The Obsidian post template SHALL include both, empty, and the page properties SHALL be documented in the README. Setting or changing either MUST NOT change the post's "Updated" date.

#### Scenario: Labelling a post
- **WHEN** the author sets `ai: ai-drafted` and `ai_note: First pass from my outline` on a post
- **THEN** the build succeeds and the post's header shows that level and note

#### Scenario: Not an edit
- **WHEN** the only change to a post is to its `ai` or `ai_note` property
- **THEN** the post's "Updated" date does not change

#### Scenario: Starting a post
- **WHEN** the author creates a post from the template
- **THEN** its properties include an empty `ai` and an empty `ai_note`

#### Scenario: Page labels
- **WHEN** a page such as the colophon sets `ai`
- **THEN** its header shows the badge
