## MODIFIED Requirements

### Requirement: Colophon
The colophon at `/colophon/` SHALL describe how the site is made, with sections on typography, design, words, generator, build, hosting and privacy, and photos, and SHALL link to the style guide.

#### Scenario: Accurate photo credit
- **WHEN** the colophon describes the photos
- **THEN** it does not claim authorship of images the author did not take

#### Scenario: Link to the style guide
- **WHEN** a reader opens the colophon
- **THEN** it links to `/styleguide/`
