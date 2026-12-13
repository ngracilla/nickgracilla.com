## ADDED Requirements

### Requirement: Project notes
Every Markdown note under `projects/`, at any depth, other than `projects/projects.md`, SHALL be one project. A project note SHALL have the properties `title`, `vision`, `status`, `start`, `end`, `posts` and `draft`; `vision`, `start`, `end` and `posts` may be blank. `vision` says in a line or two what the project is for. The build SHALL warn about a missing or unused property. An Obsidian template SHALL create a note with all of them. Two project notes with the same file name MUST fail the build. A project note holds text only; a picture in one MUST fail the build. A draft project SHALL NOT be published.

#### Scenario: A new project
- **WHEN** the author creates a project from the template
- **THEN** it appears on the Projects page and the build reports nothing about it

#### Scenario: Two notes with one name
- **WHEN** two theme folders each hold `ideas.md`
- **THEN** the build fails and names both notes

### Requirement: Project status
A project's `status` SHALL be set by hand to `idea`, `active`, `paused` or `done`. A blank or other value SHALL be shown as `idea`, and the build SHALL warn, naming the note.

#### Scenario: An end date on an active project
- **WHEN** a project has `status: active` and a past `end`
- **THEN** it is shown as active

### Requirement: Project themes come from folders
A project's theme SHALL be the folders between `projects/` and its note. No tag or property sets it, and project themes SHALL NOT appear on the Topics pages.

#### Scenario: Re-filing a project
- **WHEN** the author moves a note from `projects/tech/` to `projects/culinary/baking/`
- **THEN** its card shows Culinary / Baking

### Requirement: Project links to posts
A project SHALL link to posts only through the links listed in its `posts` property, written as Obsidian wikilinks. A link that names no post MUST fail the build. A draft or unlisted post SHALL NOT be shown.

#### Scenario: A listed post
- **WHEN** `posts` holds `[[home-automation-part-1-requirements]]`
- **THEN** the card links to that post by its title

#### Scenario: A broken link
- **WHEN** `posts` names a post that does not exist
- **THEN** the build fails and names the project and the link

## MODIFIED Requirements

### Requirement: Every note carries every property
Every post and page (the home page included), and the Obsidian template that creates posts, SHALL have each supported property: `title`, `shortTitle`, `description`, `tags`, `date`, `draft`, `cover`, `coverFocus`, `favorite`, `ai`, `ai_note`, `toc`, `canonical`, `noindex`, `excludeSearch` and `unlisted`. The home and About notes SHALL also have `photo`, and the About note `socialLinks`; the sign-off needs none, and project notes have their own set (see Project notes). A blank value SHALL mean the same as leaving the property out. The build SHALL warn, naming the note, about one that is missing, and tests SHALL fail if the template lacks one.

#### Scenario: A new post
- **WHEN** a post is created from the template
- **THEN** it has every supported property and the build reports nothing about them

#### Scenario: A blank value
- **WHEN** `toc`, `favorite` or `draft` is blank
- **THEN** the post shows its contents, is not a favorite and is published

#### Scenario: Adding the properties to existing notes
- **WHEN** the missing properties are added
- **THEN** no page's content or "Updated" date changes
