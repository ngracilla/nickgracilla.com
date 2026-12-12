## MODIFIED Requirements

### Requirement: Style guide page
`/styleguide/` SHALL show every typographic style the site offers and every content feature the vault can express, each rendered by the same pipeline as a post. It SHALL NOT appear in the navigation, the footer, search results, feeds, tag pages or the sitemap.

#### Scenario: Typography
- **WHEN** a reader opens the style guide
- **THEN** they see headings one to six, paragraphs, bold, italic, inline code, links, ordered, unordered and nested lists, blockquotes with attribution, rules and tables, in the site's fonts and colors

#### Scenario: Content features
- **WHEN** a reader opens the style guide
- **THEN** they see each type of callout, the short answer, numbered steps, a footnote, math, a diagram, a code block in several languages, an image, a link to another note, the page properties an author can set, and the AI label properties with the four levels

#### Scenario: Result and source together
- **WHEN** the guide shows a feature
- **THEN** it also shows the Markdown that produces it

#### Scenario: Both color modes
- **WHEN** the reader switches between light and dark
- **THEN** every example remains readable

#### Scenario: Kept out of the way
- **WHEN** the site is built
- **THEN** the guide is absent from the footer, navigation, search index, feeds and sitemap
