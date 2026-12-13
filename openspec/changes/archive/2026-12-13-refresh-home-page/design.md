## Context

See proposal.md for why. The home page is `src/pages/index.astro`, in the narrow reading column. "Highlights" uses a card component that nothing else uses. Project cards on `/projects/` already have an anchor per project. The home note and the About note each have their own photo, and a note may only name pictures in its own folder.

## Goals / Non-Goals

**Goals:**
- "Lately" high enough to be seen early; "Highlights" about half its height.
- One place to change the author's photo.

**Non-Goals:**
- Changing the home introduction's words, the About page, or the Projects page's look.
- A hand-set order for featured projects.
- Keeping a post from appearing in both "Lately" and "Highlights"; it may.

## Decisions

- **`featured`, a checkbox, not `favorite`.** Obsidian gives a property one type across the vault, and posts use `favorite` as a number. Alternative considered: `favorite` with any value.
- **Write `featured: false`, not blank, in notes and the template.** Obsidian then shows a checkbox from the value alone, as it does for `draft`, with no change to the vault's settings.
- **The home page reads the About note's `photo`.** The pictures-beside-notes rule is untouched, since no note points outside its folder. Alternative considered: a copy of the portrait in `home/`, which would be two files to keep in step.
- **Featured projects are rows, like Highlights**, in their own small component. Small boxed cards were built first and dropped: their heights were uneven and one without a vision looked empty.
- **Highlight rows use a small image made at build time** (about twice the shown size), so the page does not download card-sized covers for thumbnails.
- **`featured` joins the properties that do not count as edits** in `updated.ts`, so adding it to every project note needs no skip-list entry.

## Risks / Trade-offs

- [The Projects page packs its cards after loading, which can move a linked card out of view] → test the link at phone and desktop widths, and scroll to the card again after packing if needed.
- [Featuring many projects makes the page long] → the author chooses how many; nothing caps it. They come last, so nothing is pushed down.
- [Nothing is featured at first, so no "Projects" section shows] → the author ticks the ones they want; checking the section needs at least one, set temporarily if none is.
- [Project notes are edited by hand in Obsidian] → the change to them only adds the one line.
