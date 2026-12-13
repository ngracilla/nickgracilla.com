# site-pages Specification

## Purpose
Defines the site's pages and addresses, so that links and feed subscriptions made to the Hugo site keep working.

## Requirements

### Requirement: Existing URLs keep working
Every URL in the live Hugo sitemap SHALL resolve on the new site, except `/categories/` and tag pages that no published post uses.

#### Scenario: URL check
- **WHEN** the saved list of live URLs is checked against the build
- **THEN** only the listed exceptions are missing

#### Scenario: Punctuation in an old folder name
- **WHEN** a reader opens `/posts/my-fathers-house/`
- **THEN** the post loads

### Requirement: Tag pages
Displayed tags SHALL link to a page listing the posts with that tag. The Topics page SHALL be the "By topic" view of Writing: headed "Writing", titled "Topics" in the browser, and divided into sections, sections and tags each in alphabetical order, with each tag's post count. The Topics page and the topic pages SHALL show each tag's name as the notes write it.

#### Scenario: Selecting a tag
- **WHEN** a reader selects a tag on a post
- **THEN** they see all listed posts with that tag

#### Scenario: Sections
- **WHEN** a reader opens `/tags/`
- **THEN** tags appear under their section's heading

#### Scenario: Names with capitals
- **WHEN** a reader sees the AI topic on the Topics page or opens its page
- **THEN** it reads "AI"

### Requirement: Feeds and sitemap
The site SHALL serve an RSS feed at `/posts/index.xml`, a feed for each tag at `/tags/<tag>/index.xml`, and `/sitemap.xml`.

#### Scenario: Existing subscriber
- **WHEN** a feed reader fetches `/posts/index.xml`
- **THEN** it receives a valid feed of published posts

### Requirement: Colophon
The colophon at `/colophon/` SHALL describe how the site is made, with sections on typography, design, words, generator, build, hosting and privacy, and photos, and SHALL link to the style guide.

#### Scenario: Accurate photo credit
- **WHEN** the colophon describes the photos
- **THEN** it does not claim authorship of images the author did not take

#### Scenario: Link to the style guide
- **WHEN** a reader opens the colophon
- **THEN** it links to `/styleguide/`

### Requirement: Home page
`/` SHALL show, in order: the introduction written in the vault's home note, with the author's photo from the About note; the three newest listed posts under "Lately", followed by matching small buttons to all posts and to the Topics page; the favorite posts under "Highlights"; and the featured projects under "Projects". It SHALL NOT list every post or any individual topics.

Each featured project SHALL be a row with its title and, if it has one, its vision, and no status. The row SHALL link to that project's card on `/projects/`. Rows SHALL be ordered by newest start date, undated ones last, then by title. A button to all projects SHALL follow them. Each favorite post SHALL be a row with a small picture of its cover, its title and its description.

#### Scenario: Visiting the domain
- **WHEN** a reader opens the domain
- **THEN** they see the home page without being redirected

#### Scenario: Order of the sections
- **WHEN** there are featured projects and favorite posts
- **THEN** the page shows the introduction, "Lately", "Highlights" and "Projects", in that order

#### Scenario: Opening a featured project
- **WHEN** a reader selects a project on the home page, on a wide screen or a phone
- **THEN** `/projects/` opens with that project's card in view

#### Scenario: No featured projects
- **WHEN** no published project is featured
- **THEN** the "Projects" section, button included, is left out

#### Scenario: A finished project that is still featured
- **WHEN** a featured project's status is done or paused
- **THEN** it stays on the home page

#### Scenario: A phone
- **WHEN** `/` is viewed 320 pixels wide
- **THEN** nothing scrolls sideways

#### Scenario: Changing the photo
- **WHEN** the author changes the About note's `photo`
- **THEN** the home page and the About page both show the new picture

#### Scenario: Finding topics
- **WHEN** a reader selects the Topics button under "Lately"
- **THEN** they reach `/tags/`

#### Scenario: Favorites in order
- **WHEN** posts are marked as favorites 1, 2 and 3
- **THEN** "Highlights" shows them in that order, each with its title, description and cover picture

#### Scenario: Favorite without a cover
- **WHEN** a favorite post has no cover image
- **THEN** its row shows a decorative placeholder and lines up with the others

#### Scenario: No favorites
- **WHEN** no post is marked as a favorite
- **THEN** the "Highlights" section is left out


### Requirement: Post list by year
`/posts/` SHALL list every listed post, newest first, under a heading for each year, showing each post's month and title.

#### Scenario: Scanning the archive
- **WHEN** a reader opens `/posts/`
- **THEN** all listed posts appear grouped by year

### Requirement: Short titles in lists
Every list of posts (the home page "Highlights" and "Lately", `/posts/`, tag pages and "Related") SHALL show a post's short title if it has one, and its full title otherwise. Each listed title SHALL link to the post.

#### Scenario: Post with a short title
- **WHEN** a post has a short title
- **THEN** every list shows the short title and links to the post

#### Scenario: Post without a short title
- **WHEN** a post has no short title
- **THEN** every list shows its full title

#### Scenario: Full title elsewhere
- **WHEN** a post has a short title
- **THEN** its own page heading, the browser tab, search results and feeds still use the full title

### Requirement: Link previews
Every page SHALL declare a preview image and the tags that social sites and chat apps read (title, description, address, site name, type, a large-image card, and for posts the publication date). The image SHALL be the site's own image, except a post with a cover, which SHALL use that cover cropped to the preview shape around its `coverFocus`. Preview images MUST be small enough to load quickly (under 1 MB), and MUST have a text description.

#### Scenario: A page without a cover
- **WHEN** a link to the home page, a list or any page without a cover is shared
- **THEN** the preview shows the site's image: the mark, the site name and tagline

#### Scenario: A post with a cover
- **WHEN** a link to a post with a local cover is shared
- **THEN** the preview shows that cover, cropped to the preview shape with its subject kept in view, and a small site badge

#### Scenario: A post whose cover is a remote address
- **WHEN** a post's cover is a web address rather than a file in the project
- **THEN** its preview shows the site's image

#### Scenario: A huge cover
- **WHEN** a post's cover file is several megabytes
- **THEN** its preview image is still under 1 MB

### Requirement: Statistics page
The site SHALL have a statistics page at `/stats/` that publishes how the site performs: Lighthouse scores and timings before and after optimization, and the weight of key pages. It SHALL NOT report counts about the content (posts, words, pictures). Every figure SHALL show the date it was measured, and the page SHALL say that these are lab measurements, not those of real visitors. It SHALL be linked from the colophon and the footer, appear in the sitemap, and its numbers MUST come from the recorded results, not be typed in.

#### Scenario: Reading the results
- **WHEN** a reader opens the statistics page
- **THEN** they see each audited page's scores and timings, with the baseline beside the latest result, and the date they were measured

#### Scenario: Updating the numbers
- **WHEN** the author runs the audit and rebuilds
- **THEN** the page shows the new results with no other edit

#### Scenario: Finding it
- **WHEN** a reader looks for how the site is measured
- **THEN** the colophon links to the statistics page

### Requirement: Two views of writing
`/posts/` and `/tags/` SHALL each show the same switch under the heading, with "By date" and "By topic", marking the one being viewed.

#### Scenario: Browsing by topic
- **WHEN** a reader on `/posts/` selects "By topic"
- **THEN** `/tags/` opens with "By topic" marked

#### Scenario: Back to dates
- **WHEN** a reader on `/tags/` selects "By date"
- **THEN** `/posts/` opens with "By date" marked

### Requirement: About page intro card
`/about/` SHALL open with a card holding the author's photo cropped to a circle, the author's name, a one-line introduction, and links to the author's social profiles. The photo, introduction and social links SHALL come from the About note, the links in the order listed there, each named from its web address. The photo MUST have a text description. A part that is blank SHALL be left out without leaving an empty space.

#### Scenario: A phone
- **WHEN** `/about/` is viewed 320 pixels wide
- **THEN** the card and text are in one column and nothing scrolls sideways

#### Scenario: Changing the photo
- **WHEN** the author puts another picture beside the About note and names it in `photo`
- **THEN** the card shows it

#### Scenario: Changing the links
- **WHEN** the author adds, removes or reorders an address in the About note's `socialLinks`
- **THEN** the card shows the same links in the same order

#### Scenario: No introduction line
- **WHEN** the About note's `description` is blank
- **THEN** the card shows the photo, name and links only

### Requirement: Projects library
`/projects/` SHALL show the introduction from `projects/projects.md` and then one card for each published project, holding its status, any start and end month, theme, title, vision, text and posts, with the vision between the title and the text. The status SHALL be a labelled mark, readable without color: a light blue dot for idea, a green dot for active, a check mark for done and a grey dot for paused. A paused card SHALL look muted. A board column SHALL be marked the same way and tinted to match. Cards SHALL be grouped by status in the order idea, active, done, paused, and within a group by newest start date, then title. A reader SHALL be able to show one theme at a time, including its sub-themes. On a wide screen the page SHALL be a board with one column for each status, in that order, each headed with its name and number of projects, empty columns included. On narrower screens the groups SHALL follow one another, and empty ones SHALL be left out. Cards of different heights SHALL pack into columns without holes between them, keeping their order in the page. Without JavaScript every card SHALL show. Each card SHALL have its own link on the page. There are no separate project pages. A project with a start date and no end date SHALL read "Started", or "Starts" if the date is after the day the site is built.

#### Scenario: Rearranging
- **WHEN** a reader filters by theme, in a browser that can animate it
- **THEN** cards move smoothly to their new places, unless the reader has asked for reduced motion

#### Scenario: Filtering by a theme
- **WHEN** a reader chooses Culinary
- **THEN** projects under Culinary, including Culinary / Baking, show and others are hidden

#### Scenario: A phone
- **WHEN** `/projects/` is viewed 320 pixels wide
- **THEN** the cards are one column and nothing scrolls sideways

#### Scenario: A project that has not started
- **WHEN** a project's start date is in the future and it has no end date
- **THEN** its card reads "Starts" with the month and year

#### Scenario: No start date
- **WHEN** a project has no `start`
- **THEN** its card shows no date and sorts after dated projects
