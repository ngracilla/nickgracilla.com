## ADDED Requirements

### Requirement: Color system
The style guide SHALL show every color the theme defines, each with a swatch and value for light and for dark, and what it is used for. Values and swatches SHALL come from the stylesheet that colors the site, not be typed in the note. The note SHALL say which colors are shown, how they are grouped and what each is for.

#### Scenario: Both modes at once
- **WHEN** a reader opens the style guide in either mode
- **THEN** each color shows its light and its dark swatch and value side by side

#### Scenario: A color changes
- **WHEN** a value changes in the stylesheet and the site is built
- **THEN** the guide shows the new value with no change to the note

#### Scenario: A color left out
- **WHEN** the stylesheet defines a color the guide does not list
- **THEN** the tests fail and name it

#### Scenario: A color that does not exist
- **WHEN** the guide lists a color the stylesheet does not define
- **THEN** the build fails and names it

### Requirement: Grouped by purpose
The style guide SHALL be grouped, in this order, into design, standard Markdown writing, the features beyond it and note properties, and its table of contents SHALL show the groups. The design group SHALL explain how the page background is built.

#### Scenario: Looking something up
- **WHEN** a reader opens the table of contents
- **THEN** they see the four groups with their sections beneath them

#### Scenario: The background
- **WHEN** a reader reaches the colors
- **THEN** they learn what the base and the wash are, how the wash moves and when it does not
