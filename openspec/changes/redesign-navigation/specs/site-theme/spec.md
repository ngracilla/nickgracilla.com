## MODIFIED Requirements

### Requirement: Navigation and footer
Every page SHALL have a navbar with the mark and the site name linking to the home page, Writing, Projects and About in that order, search and the color toggle. An Ideas link, when added, SHALL sit between Projects and About. Writing SHALL be marked as the current section on the post list, posts, the Topics page and topic pages. Every page SHALL have a footer for the copyright, the site's technical pages and the brand: left-aligned on the same edge as the reading column above it, the site's tagline on its own line, and below it the copyright followed by links to the colophon, the AI disclosure and the statistics page. The footer SHALL NOT repeat the header's links or show the mark. Breadcrumbs SHALL NOT be shown.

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

## ADDED Requirements

### Requirement: Compact header on narrow screens
Where the full navbar would not fit on one row with four links, the header SHALL be a single row holding the mark and site name, a search button shown as an icon without a keyboard hint, and a menu button. The menu SHALL hold the navigation links and the color toggle. It SHALL open and close by touch, keyboard and screen reader, and close on Escape or a tap outside.

#### Scenario: A narrow phone
- **WHEN** the site is viewed 320 pixels wide
- **THEN** the header is one row and nothing scrolls sideways

#### Scenario: Using the menu
- **WHEN** a reader opens the menu and selects About
- **THEN** `/about/` opens

#### Scenario: A wide screen
- **WHEN** the site is viewed on a desktop
- **THEN** the links, search and color toggle are all in the bar and there is no menu button

#### Scenario: Room for another link
- **WHEN** a fourth navigation link is added
- **THEN** the full navbar still does not wrap at any width where it is shown

#### Scenario: Widening with the menu open
- **WHEN** the menu is open and the window grows wide enough for the full navbar
- **THEN** the menu closes and the links and color toggle are back in the bar

### Requirement: Header returns on scroll
On narrow screens the header SHALL move out of view as the reader scrolls down and return as soon as the reader scrolls up. It SHALL stay in view at the top of a page, while the menu is open and while something in it has keyboard focus. With reduced motion it SHALL appear and disappear without sliding.

#### Scenario: Reading on
- **WHEN** a reader on a phone scrolls down a post
- **THEN** the header leaves the screen

#### Scenario: Going back
- **WHEN** the reader then scrolls up a little
- **THEN** the header returns without going to the top of the page
