# content-source Specification

## Purpose
Defines how the Obsidian vault becomes site content, so the author can keep writing in plain Markdown and trust that mistakes are caught before publishing.

## Requirements

### Requirement: Vault is the content source
The site SHALL be built from `blog-nickgracilla/` in place. The `templates/` folder MUST NOT be published.

#### Scenario: Post edited in Obsidian
- **WHEN** the author edits a post in Obsidian and builds
- **THEN** the change appears with no other file edited

### Requirement: Slug-named post files
Each post SHALL be `posts/<slug>/<slug>.md` with its images beside it, and the folder name SHALL determine its URL.

#### Scenario: Finding a post
- **WHEN** the author types part of a slug into Obsidian's Quick Switcher
- **THEN** the post appears under that name, not as "index"

#### Scenario: New post from template
- **WHEN** the author creates a post with the Templater template and enters a slug
- **THEN** a draft is created at `posts/<slug>/<slug>.md`

### Requirement: Forgiving frontmatter
`title` SHALL be required, and posts SHALL also require `date`. Empty and unrecognized fields MUST NOT fail the build.

#### Scenario: Blank template fields
- **WHEN** a post has `tags:` and `image:` with no values
- **THEN** the build succeeds

#### Scenario: Missing title
- **WHEN** a post has no `title`
- **THEN** the build fails and names the file

### Requirement: Visibility flags
Drafts SHALL be left out of production builds. Unlisted posts SHALL be published but left out of listings. Posts marked `excludeSearch` SHALL be left out of search.

#### Scenario: Unlisted post
- **WHEN** a post has `unlisted: true`
- **THEN** its URL works and it appears in no post list

### Requirement: Markdown features
The site SHALL render tables, footnotes, highlighted code, callouts (`> [!NOTE]` and the other GitHub types), math between `$$`, and `mermaid` code blocks as diagrams.

#### Scenario: Callout
- **WHEN** a post contains a `> [!CAUTION]` block
- **THEN** it renders as a styled caution box without the marker text

### Requirement: Steps
Headings between `%% steps %%` and `%% /steps %%` SHALL render as numbered steps: the level-three headings, or the level-four headings when the block has no level-three one. The markers SHALL NOT be visible, and the headings SHALL remain in the table of contents.

#### Scenario: Steps with code
- **WHEN** a steps section has two headings with code blocks beneath them
- **THEN** the page shows steps 1 and 2, each with its code

#### Scenario: Steps inside a section
- **WHEN** a steps block holds only level-four headings
- **THEN** they are numbered, and the table of contents shows them under their level-three section

#### Scenario: Unclosed marker
- **WHEN** `%% steps %%` has no closing marker
- **THEN** the build fails and names the file

### Requirement: Links between notes
Relative links to other notes SHALL become links to those pages.

#### Scenario: Broken note link
- **WHEN** a post links to a note that does not exist or is not published
- **THEN** the build fails and names the post and link

### Requirement: Missing images fail the build
Every local image a post refers to MUST exist.

#### Scenario: Missing image
- **WHEN** a post refers to an image file that is not there
- **THEN** the build fails and names the post and image

### Requirement: No per-post author
Posts SHALL NOT need any author field.

#### Scenario: New post
- **WHEN** a post has no author field
- **THEN** page metadata and feeds name the site's author

### Requirement: Favorite posts
A post SHALL be marked as a favorite by giving its `favorite` property a number, which sets its position on the home page. Drafts and unlisted posts MUST NOT appear as favorites.

#### Scenario: Marking a post
- **WHEN** the author sets `favorite: 1` on a published post
- **THEN** it appears first on the home page after the next build

#### Scenario: Empty property
- **WHEN** a post has `favorite:` with no value
- **THEN** it is not a favorite and the build succeeds

#### Scenario: Draft favorite
- **WHEN** a draft has a `favorite` number
- **THEN** it does not appear on the published home page

### Requirement: Short titles
A post SHALL accept an optional `shortTitle` property, used only where posts are listed. An empty value MUST be treated as absent.

#### Scenario: Setting a short title
- **WHEN** the author sets `shortTitle: "Illinois groundcovers"` on a post
- **THEN** the build succeeds and the post's full `title` is unchanged

#### Scenario: Empty property
- **WHEN** a post has `shortTitle:` with no value
- **THEN** the post is listed under its full title and the build succeeds

#### Scenario: Not an edit
- **WHEN** the only change to a post is to its `shortTitle` property, including adding it blank
- **THEN** the post's "Updated" date does not change

### Requirement: New posts start with a blank short title
The Obsidian post template SHALL include an empty `shortTitle` property, and every existing post SHALL carry one, so the property is visible to fill in.

#### Scenario: Starting a post
- **WHEN** the author creates a post from the template
- **THEN** its properties include an empty `shortTitle`

### Requirement: Pictures live beside their posts
Every picture a note shows (in its text, as its `cover`, or as a page's `photo`) SHALL be a file in the same folder as that note. Notes MUST NOT point at `/img/...`, `/uploads/...` or any other file under `public/`, and MUST NOT use a picture hosted on the web. The folder `public/` SHALL hold only site files (icons, link-preview images and the like), never post pictures. A picture used by more than one note SHALL be a copy in each note's folder. The vault SHALL NOT hold a picture file anywhere but in a post's or page's folder.

#### Scenario: A picture dropped into public
- **WHEN** a note refers to `/img/photo.jpg`, or a picture is added under `public/img` or `public/uploads`
- **THEN** the build fails and names the note or file and says pictures belong beside the post

#### Scenario: A picture outside the note's folder
- **WHEN** a note shows a picture by a path that leaves its folder, such as `../../photo.jpg`
- **THEN** the build fails, naming the note and the path

#### Scenario: A loose picture
- **WHEN** a picture file is in the vault but not in a post's or page's folder
- **THEN** the build fails and names the file

#### Scenario: A picture on the web
- **WHEN** a note shows a picture from a web address
- **THEN** the build fails, naming the note and the address

#### Scenario: A picture beside its post
- **WHEN** a note shows `![](photo.jpg)` and `photo.jpg` is in the note's folder
- **THEN** the build accepts it and publishes it in sizes suited to each screen

### Requirement: Heavy pictures are reported
The build SHALL warn, naming each file, about a picture beside a note that `npm run images` would shrink (wider than 1600 pixels, or a heavy full-color PNG), and MUST NOT fail because of it.

#### Scenario: A camera original
- **WHEN** a 4000-pixel photo is added beside a post
- **THEN** the build succeeds and lists the file as heavy, with the command that shrinks it

### Requirement: AI label properties
A post or page SHALL accept an optional `ai` property (one of the four levels) and an optional `ai_note` property (one short line). Empty values MUST be treated as absent. The Obsidian post template SHALL include both, empty, and the page properties SHALL be documented in the README. Setting or changing either MUST NOT change the post's "Updated" date.

#### Scenario: Labelling a post
- **WHEN** the author sets `ai: ai-drafted` and `ai_note: First pass from my outline` on a post
- **THEN** the build succeeds and the post's header shows that level and note

#### Scenario: Not an edit
- **WHEN** the only change to a post is to its `ai` or `ai_note` property
- **THEN** the post's "Updated" date does not change

#### Scenario: Starting a post
- **WHEN** the author creates a post from the template
- **THEN** its properties include an empty `ai` and an empty `ai_note`

#### Scenario: Page labels
- **WHEN** a page such as the colophon sets `ai`
- **THEN** its header shows the badge

### Requirement: Nested tags from the notes
The notes SHALL be the only list of tags: the site SHALL NOT keep a separate one. A note SHALL write a tag nested under its section (`technology/astro`), or bare where the tag is its own section (`travel`). The section's name SHALL come from the part before the slash and the tag's name from the part after it, hyphens as spaces, first letter capitalized and other capitals as typed. Addresses and post headers SHALL use the last part, lowercased. The build SHALL warn, naming the post, about a published post with no tags or more than three, and about a tag filed differently from most posts that use it, and SHALL NOT fail for any of these.

#### Scenario: A nested tag
- **WHEN** a post has `technology/DevOps`
- **THEN** its header shows `#devops`, linking to `/tags/devops/`, and the topic is named "DevOps" under "Technology"

#### Scenario: A new tag
- **WHEN** a post is given a tag no other post has
- **THEN** it appears on the Topics page under its section with no other file changed

#### Scenario: A tag filed two ways
- **WHEN** one post writes `astro` where others write `technology/astro`
- **THEN** the build succeeds and warns, naming the post and the tag

#### Scenario: Untagged post
- **WHEN** a published post has no tags
- **THEN** the build succeeds and warns, naming the post

#### Scenario: Retagging the existing posts
- **WHEN** the existing posts are retagged
- **THEN** no post's "Updated" date changes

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

### Requirement: Project notes
Every Markdown note under `projects/`, at any depth, other than `projects/projects.md`, SHALL be one project. A project note SHALL have the properties `title`, `vision`, `status`, `start`, `end`, `posts`, `featured` and `draft`; `vision`, `start`, `end` and `posts` may be blank. `vision` says in a line or two what the project is for. The build SHALL warn about a missing or unused property. An Obsidian template SHALL create a note with all of them. Two project notes with the same file name MUST fail the build. A project note holds text only; a picture in one MUST fail the build. A draft project SHALL NOT be published.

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

### Requirement: Project dates are picked in Obsidian
In the vault, a project's `start` and `end` SHALL be Obsidian Date properties, so that Obsidian offers a date picker for them on each device the author writes on. A value SHALL be written as `YYYY-MM-DD` or left blank. Writing a date this way SHALL NOT change what the Projects or home page shows.

#### Scenario: Entering a date
- **WHEN** the author edits `start` or `end` on a project note, on the Mac or the iPad
- **THEN** Obsidian offers a date picker and stores the choice as `YYYY-MM-DD`

#### Scenario: A first-of-the-month date
- **WHEN** a project has `start: 2026-09-01`
- **THEN** its card shows Sep 2026
