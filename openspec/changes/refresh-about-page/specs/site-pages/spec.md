## ADDED Requirements

### Requirement: About page intro card
`/about/` SHALL open with a card holding the author's photo cropped to a circle, the author's name, a one-line introduction, and links to the author's social profiles. The photo, introduction and social links SHALL come from the About note, the links in the order listed there, each named from its web address. The photo MUST have a text description. A part that is blank SHALL be left out without leaving an empty space.

#### Scenario: A phone
- **WHEN** `/about/` is viewed 320 pixels wide
- **THEN** the card and text are in one column and nothing scrolls sideways

#### Scenario: Changing the photo
- **WHEN** the author puts another picture beside the About note and names it in `photo`
- **THEN** the card shows it

#### Scenario: Changing the links
- **WHEN** the author adds, removes or reorders an address in the About note's `socialLinks`
- **THEN** the card shows the same links in the same order

#### Scenario: No introduction line
- **WHEN** the About note's `description` is blank
- **THEN** the card shows the photo, name and links only
