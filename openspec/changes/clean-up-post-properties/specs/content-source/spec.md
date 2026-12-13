## ADDED Requirements

### Requirement: Every note carries every property
Every post and page (the home page included), and the Obsidian template that creates posts, SHALL have each supported property: `title`, `shortTitle`, `description`, `tags`, `date`, `draft`, `cover`, `coverFocus`, `favorite`, `ai`, `ai_note`, `toc`, `canonical`, `noindex`, `excludeSearch` and `unlisted`. The home note SHALL also have `photo`; the sign-off needs none. A blank value SHALL mean the same as leaving the property out. The build SHALL warn, naming the note, about one that is missing, and tests SHALL fail if the template lacks one.

#### Scenario: A new post
- **WHEN** a post is created from the template
- **THEN** it has every supported property and the build reports nothing about them

#### Scenario: A blank value
- **WHEN** `toc`, `favorite` or `draft` is blank
- **THEN** the post shows its contents, is not a favorite and is published

#### Scenario: Adding the properties to existing notes
- **WHEN** the missing properties are added
- **THEN** no page's content or "Updated" date changes

### Requirement: Unused properties are reported
The build SHALL warn, naming the note and the property, when a post, page or home-page note has a property the site does not use. Obsidian's own `aliases` and `cssclasses` SHALL be allowed when they hold a value. The build SHALL NOT fail for this.

#### Scenario: A leftover property
- **WHEN** a post has `overline: Voice Design`
- **THEN** the build succeeds and warns, naming the post and `overline`

#### Scenario: Blank template fields
- **WHEN** a post has blank `shortTitle`, `cover` and `ai_note`
- **THEN** nothing is reported

#### Scenario: Removing the old properties
- **WHEN** the old properties are removed from the existing notes
- **THEN** no note's text or "Updated" date changes
