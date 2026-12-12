## MODIFIED Requirements

### Requirement: Navigation and footer
Every page SHALL have a navbar with the mark and the site name linking to the home page, Writing, About, Projects, search and the color toggle. Every page SHALL have a footer for the copyright, the site's technical pages and the brand: left-aligned on the same edge as the reading column above it, the site's tagline on its own line, and below it the copyright followed by links to the colophon, the AI disclosure and the statistics page. The footer SHALL NOT repeat the header's links or show the mark. Breadcrumbs SHALL NOT be shown.

#### Scenario: Reaching the colophon
- **WHEN** a reader selects Colophon in the footer
- **THEN** the colophon opens

#### Scenario: Reaching the AI disclosure
- **WHEN** a reader selects AI disclosure in the footer
- **THEN** `/ai/` opens

#### Scenario: Reaching the statistics
- **WHEN** a reader selects Statistics in the footer
- **THEN** `/stats/` opens

#### Scenario: Small screen
- **WHEN** the site is viewed on a phone
- **THEN** all navigation is reachable, the footer's lines share the text's left edge, and no line starts with a separator or holds a single word of the tagline

#### Scenario: Going home
- **WHEN** a reader selects the mark or the site name
- **THEN** the home page opens
