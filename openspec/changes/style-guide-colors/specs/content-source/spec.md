## MODIFIED Requirements

### Requirement: Steps
Headings between `%% steps %%` and `%% /steps %%` SHALL render as numbered steps: the level-three headings, or the level-four headings when the block has no level-three one. The markers SHALL NOT be visible, and the headings SHALL remain in the table of contents.

#### Scenario: Steps with code
- **WHEN** a steps section has two headings with code blocks beneath them
- **THEN** the page shows steps 1 and 2, each with its code

#### Scenario: Steps inside a section
- **WHEN** a steps block holds only level-four headings
- **THEN** they are numbered, and the table of contents shows them under their level-three section

#### Scenario: Unclosed marker
- **WHEN** `%% steps %%` has no closing marker
- **THEN** the build fails and names the file
