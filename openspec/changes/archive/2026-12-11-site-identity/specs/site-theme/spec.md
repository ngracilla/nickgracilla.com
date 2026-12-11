## ADDED Requirements

### Requirement: Site mark
The site SHALL have a mark, a lotus drawn in the active palette (rust on paper in light, ember on dark brown in dark), shown beside the site name in the header. The mark MUST keep its shape and gaps on the page's background and MUST NOT be a raster image.

#### Scenario: Both color modes
- **WHEN** a reader switches between light and dark
- **THEN** the mark changes with the palette and its petals stay distinct from one another

#### Scenario: Small sizes
- **WHEN** the mark is shown at 32 pixels or smaller
- **THEN** a simpler form with fewer, more widely spaced petals is used so it stays legible

### Requirement: Own icons
The site SHALL serve its own favicon (SVG and ICO), PNG icons, home-screen icon and installed-app icons drawn from the mark, and its web manifest SHALL carry the site's name and palette colors. No icon or manifest field MAY refer to the theme the site grew from.

#### Scenario: Browser tab
- **WHEN** a page is open in a browser tab
- **THEN** the tab shows the mark, legibly at 16 pixels

#### Scenario: Added to a home screen
- **WHEN** a reader adds the site to a phone's home screen
- **THEN** the icon shows the mark on a solid palette-colored tile and is named for the site

## MODIFIED Requirements

### Requirement: Navigation and footer
Every page SHALL have a navbar with the mark and the site name linking to the home page, Writing, About, Projects, search and the color toggle, and a footer with the copyright and a link to the colophon. Breadcrumbs SHALL NOT be shown.

#### Scenario: Reaching the colophon
- **WHEN** a reader selects Colophon in the footer
- **THEN** the colophon opens

#### Scenario: Small screen
- **WHEN** the site is viewed on a phone
- **THEN** all navigation is reachable

#### Scenario: Going home
- **WHEN** a reader selects the mark or the site name
- **THEN** the home page opens
