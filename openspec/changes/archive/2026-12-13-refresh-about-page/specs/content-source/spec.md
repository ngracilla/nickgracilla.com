## MODIFIED Requirements

### Requirement: Every note carries every property
Every post and page (the home page included), and the Obsidian template that creates posts, SHALL have each supported property: `title`, `shortTitle`, `description`, `tags`, `date`, `draft`, `cover`, `coverFocus`, `favorite`, `ai`, `ai_note`, `toc`, `canonical`, `noindex`, `excludeSearch` and `unlisted`. The home and About notes SHALL also have `photo`, and the About note `socialLinks`; the sign-off needs none. A blank value SHALL mean the same as leaving the property out. The build SHALL warn, naming the note, about one that is missing, and tests SHALL fail if the template lacks one.

#### Scenario: A new post
- **WHEN** a post is created from the template
- **THEN** it has every supported property and the build reports nothing about them

#### Scenario: A blank value
- **WHEN** `toc`, `favorite` or `draft` is blank
- **THEN** the post shows its contents, is not a favorite and is published

#### Scenario: Adding the properties to existing notes
- **WHEN** the missing properties are added
- **THEN** no page's content or "Updated" date changes
