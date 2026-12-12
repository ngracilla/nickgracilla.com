# style-guide Specification

## Purpose
A page that shows every typographic style and content feature the site offers, kept current by a check, so the author can see what the site can do and how to write it.

## Requirements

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

### Requirement: Guide stays current
The project SHALL keep a list of content features, and its tests SHALL fail if any feature on the list has no example in the style guide.

#### Scenario: Feature added without an example
- **WHEN** a feature is added to the list and the style guide has no example for it
- **THEN** the tests fail and name the missing feature

#### Scenario: Obsolete examples
- **WHEN** the guide shows syntax the site no longer supports
- **THEN** the build fails, because the guide is built like any other page
