## ADDED Requirements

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
