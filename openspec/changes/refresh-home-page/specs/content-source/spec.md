## ADDED Requirements

### Requirement: Featured projects
A project SHALL be featured on the home page when its `featured` property is true. False or blank means it is not; any other value means it is not, and the build SHALL warn, naming the note. Draft projects MUST NOT be shown on the published home page. Changing only `featured`, or adding it, SHALL NOT change any "Updated" date.

#### Scenario: Featuring a project
- **WHEN** the author ticks `featured` on a published project
- **THEN** it appears on the home page after the next build

#### Scenario: A draft
- **WHEN** a draft project is featured
- **THEN** it does not appear on the published home page

#### Scenario: Dates
- **WHEN** a commit changes only `featured` in some project notes
- **THEN** the Projects page's "Updated" date stays as it was

## MODIFIED Requirements

### Requirement: Every note carries every property
Every post and page (the home page included), and the Obsidian template that creates posts, SHALL have each supported property: `title`, `shortTitle`, `description`, `tags`, `date`, `draft`, `cover`, `coverFocus`, `favorite`, `ai`, `ai_note`, `toc`, `canonical`, `noindex`, `excludeSearch` and `unlisted`. The About note SHALL also have `photo` and `socialLinks`; the sign-off needs none, and project notes have their own set (see Project notes). A blank value SHALL mean the same as leaving the property out. The build SHALL warn, naming the note, about one that is missing, and tests SHALL fail if the template lacks one.

#### Scenario: A new post
- **WHEN** a post is created from the template
- **THEN** it has every supported property and the build reports nothing about them

#### Scenario: A blank value
- **WHEN** `toc`, `favorite` or `draft` is blank
- **THEN** the post shows its contents, is not a favorite and is published

#### Scenario: Adding the properties to existing notes
- **WHEN** the missing properties are added
- **THEN** no page's content or "Updated" date changes

### Requirement: Project notes
Every Markdown note under `projects/`, at any depth, other than `projects/projects.md`, SHALL be one project. A project note SHALL have the properties `title`, `vision`, `status`, `start`, `end`, `posts`, `featured` and `draft`; `vision`, `start`, `end` and `posts` may be blank. `vision` says in a line or two what the project is for. The build SHALL warn about a missing or unused property. An Obsidian template SHALL create a note with all of them. Two project notes with the same file name MUST fail the build. A project note holds text only; a picture in one MUST fail the build. A draft project SHALL NOT be published.

#### Scenario: A new project
- **WHEN** the author creates a project from the template
- **THEN** it appears on the Projects page and the build reports nothing about it

#### Scenario: Two notes with one name
- **WHEN** two theme folders each hold `ideas.md`
- **THEN** the build fails and names both notes
