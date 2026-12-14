## ADDED Requirements

### Requirement: Project dates are picked in Obsidian
In the vault, a project's `start` and `end` SHALL be Obsidian Date properties, so that Obsidian offers a date picker for them on each device the author writes on. A value SHALL be written as `YYYY-MM-DD` or left blank. Writing a date this way SHALL NOT change what the Projects or home page shows.

#### Scenario: Entering a date
- **WHEN** the author edits `start` or `end` on a project note, on the Mac or the iPad
- **THEN** Obsidian offers a date picker and stores the choice as `YYYY-MM-DD`

#### Scenario: A first-of-the-month date
- **WHEN** a project has `start: 2026-09-01`
- **THEN** its card shows Sep 2026
