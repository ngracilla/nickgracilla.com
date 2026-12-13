# site-theme Specification

## Purpose
Defines what readers see and can do on the site: navigation, reading aids, and the sign-off that closes every post.

## Requirements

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

### Requirement: Search
Readers SHALL be able to search post and page text.

#### Scenario: Finding a post
- **WHEN** a reader searches for a word that appears in a post's body
- **THEN** the post is among the results

### Requirement: Light and dark
The site SHALL follow the system color setting, offer a toggle, remember the choice, and not flash the other theme while loading.

#### Scenario: Returning reader
- **WHEN** a reader who chose dark loads a page
- **THEN** it is dark from the first paint

### Requirement: Post reading aids
A post SHALL show its title, then one line with its date, its "Updated" date and its tags, then its AI badge, then its cover image if it has one, a table of contents unless `toc: false`, and copy buttons on code blocks. The table of contents SHALL be available at every screen width. The posted date SHALL read in long form (April 7, 2023) and the updated date in short form (`Updated 2/22/2025`).

#### Scenario: Updated date
- **WHEN** a post's text was last changed after it was published
- **THEN** "Updated" shows the short date of that change, not the date of the file renaming done by this migration

#### Scenario: Listing and cover settings
- **WHEN** the only change to a post is to its `favorite`, `shortTitle`, `cover`, `coverFocus`, `ai`, `ai_note` or old `categories` property, or to blank lines
- **THEN** its "Updated" date does not change

#### Scenario: Date line
- **WHEN** a post has been updated and has tags
- **THEN** its tags appear on the same line as the dates, and the badge on the line below

#### Scenario: Contents on a phone
- **WHEN** a post with headings is viewed on a phone
- **THEN** a collapsed "On this page" list appears above the article and opens when selected

#### Scenario: Contents on a wide screen
- **WHEN** a post with headings is viewed on a wide screen
- **THEN** the contents list is shown beside the article

### Requirement: Universal sign-off
Every post SHALL end with the content of a single sign-off note in the vault. Pages other than posts SHALL NOT show it.

#### Scenario: Editing the sign-off
- **WHEN** the author edits the sign-off note and builds
- **THEN** every post shows the new text

#### Scenario: Social link
- **WHEN** a reader follows the sign-off's social link
- **THEN** it opens `https://x.com/nickgracilla`

### Requirement: Privacy-friendly analytics
Pages SHALL keep counting visits with Simple Analytics.

#### Scenario: Built page
- **WHEN** a production page is inspected
- **THEN** it loads the Simple Analytics script

### Requirement: Field guide look
The site SHALL use its own "Field guide" design, with a warm light palette and a warm dark palette, serif headings and body text, softened title color, and section labels in small capitals.

#### Scenario: Light and dark palettes
- **WHEN** a reader views the same page in light and in dark
- **THEN** each uses its own warm palette and all text, links and code remain readable (contrast of at least 4.5 to 1 for body text, links and code)

#### Scenario: Syntax-colored code
- **WHEN** a post has a code block with a stated language
- **THEN** its parts are colored from the active palette

### Requirement: Background gradient
Pages SHALL have a subtle background gradient that drifts slowly, stronger in dark than in light.

#### Scenario: Reduced motion
- **WHEN** the reader's device asks for reduced motion
- **THEN** the gradient does not move

#### Scenario: Reading is unaffected
- **WHEN** the gradient moves
- **THEN** page content does not shift, and links and text remain selectable and clickable

### Requirement: Self-hosted fonts
All fonts SHALL be served from the site's own address.

#### Scenario: Loading a page
- **WHEN** a page is loaded
- **THEN** no request for a font or font stylesheet goes to another domain

#### Scenario: Any device
- **WHEN** the site is viewed on a non-Apple device
- **THEN** it shows the same typefaces as on a Mac

### Requirement: Related posts
A post SHALL show up to three other listed posts that share a tag with it, those sharing the most tags first. It MUST NOT show unrelated posts to fill the space.

#### Scenario: Shared tags
- **WHEN** a post shares tags with other posts
- **THEN** they are listed after the article

#### Scenario: Nothing related
- **WHEN** no other listed post shares a tag
- **THEN** no related section appears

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

### Requirement: Page updated date
Every content page other than the home page SHALL show "Updated" and a short date under its title when its text last changed, from git history, on a later day than the note's `date`; otherwise it SHALL show no date. The statistics page SHALL show the date of its latest measurement.

#### Scenario: Reading a page
- **WHEN** a reader opens `/ai/`, `/about/`, `/projects/`, `/resume/`, `/colophon/`, `/styleguide/` or `/stats/`
- **THEN** an "Updated" date appears under the title, above any AI badge

#### Scenario: Home page
- **WHEN** a reader opens the home page
- **THEN** it shows no date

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

### Requirement: Pictures in a row
Three or more pictures written on consecutive lines of a note SHALL show side by side where the page is wide enough, and stacked on a phone, without the page scrolling sideways.

#### Scenario: Three together
- **WHEN** a post has three pictures on consecutive lines
- **THEN** they show in one row on a computer and one above another on a phone
