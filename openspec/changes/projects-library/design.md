## Context

`projects/projects.md` is an ordinary page note rendered by `[page].astro`. The vault check lists page notes one folder deep and resolves relative Markdown links, not `[[wikilinks]]`. Posts are `posts/<slug>/<slug>.md`, so a post's name identifies it.

## Goals / Non-Goals

**Goals:** adding or updating a project takes one small note in Obsidian.

**Non-Goals:** project pages; pictures; tags on projects; any tie to the writing topics.

## Decisions

- **Layout:** `projects/projects.md` stays as the page's introduction. Every other Markdown file under `projects/`, at any depth, is a project. A note directly in `projects/` has no theme.
- **Theme is the folder path,** shown as "Culinary / Baking". A project has one theme. Alternative considered: tags, which the author rejected.
- **Packed columns:** the script places each card in the shortest column of a CSS grid. Alternatives: CSS columns (reads down, then across) or equal-height rows (space inside short cards).
- **Board on wide screens (64rem and up):** four lanes in CSS alone. A card there drops its status badge, which the lane heading gives, and uses smaller type. There is no sort control: the columns are the status order, and within one the newest start comes first. Narrower screens keep the grouped, packed list.
- **Card top:** one line with the theme as a small heading on the left and the status (a lit dot and word) on the right. The author chose the heading over the title; sharing its line with the status removes the empty band above it.
- **Dates sit in a footer** at the bottom of the card; the top line was crowded with them.
- **Vision type:** the heading face in italic, which the site already ships.
- **Light rules:** soft card borders and a single thin line under each group heading.
- **Status marks:** a light blue dot (a new `--idea` color) for idea, green for active, a check mark emoji for done, grey for paused, with paused cards muted. Board columns are tinted to match; small dots alone did not read.
- **Properties:** `title`, `vision`, `status`, `start`, `end`, `posts`, `draft`. The title is a property, not the file name, so capitals and punctuation survive ("Hey Siri: Log my water").
- **Status** is `idea`, `active`, `paused` or `done`. Blank or unknown is shown as `idea` and the build warns, as `ai` does. Dates never change the status.
- **`posts` holds Obsidian wikilinks** (`"[[post-name]]"`, with or without a path or label), so Obsidian suggests them and follows renames. A link to anything but an existing post fails the build. A draft or unlisted post is left off the published card.
- **File names are unique across themes.** Each card's anchor is its file name, which gives a link to a card now and an address for a page later.
- **Filtering happens in the browser** over cards already on the page. Without JavaScript every card shows, grouped by status: idea, active, done, paused. Within a group, newest start date first, then title; undated projects last.
- **The "Updated" date** of the page is the newest of its introduction and the project notes.
- **Migration** keeps each project's wording. Status comes from today's headings (Completed becomes `done`); dates start blank; the one post link moves to `posts`. The author chooses the theme folders; suggestions are offered when asked.

- **Theme folders accepted by the author** ("ok for now"): `quantified-self` (first proposed as `health`, renamed by the author) Fitness, Half marathon training; `writing` Writing mastery; `tech/data` Data Analytics; `work` Project Management, ConsultantCRM; `language` Italian; `culinary/baking` Bread-making, stale sourdough; `tech/home` Home Automation; `tech/maps` Personal GIS; `tech/code` 100DaysOfSwiftUI, Hey Siri; `music` Markdown for Music; `travel` Weekend Trip Notes.
- **Added during the work, at the author's request:** `garden` Garden allotment; `work` cross-office opportunities, cross-pharma capabilities, GTM D&A strategy, AI upskilling, local events agent; `tech/code` skill-foundry, Thresh; `tech/home` AvianVisitors and Fugleramme. Their text uses only the author's words. Their status was set to `active` because none was given.
- **The commit that splits the notes is listed in `updated-ignore.txt`,** so moving the wording moves no dates.

## Risks / Trade-offs

- [One theme per project] -> Accepted; tags could be added later.
- [Card text can grow long with no project page] -> Keep notes short; project pages are the next step if needed.
- [Old text says "In 2025"] -> Moved as written; the author revises it.
