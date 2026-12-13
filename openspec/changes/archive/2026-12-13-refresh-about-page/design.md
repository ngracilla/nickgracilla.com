## Context

About is an ordinary page note rendered by `[page].astro`. Its photo sits in the body with an italic caption. Only the home note has a `photo` property today.

## Goals / Non-Goals

**Goals:** an intro card that is edited from the vault wherever it is content.

**Non-Goals:** a general picture caption feature (its own backlog item); changes to the home, Projects or resume pages.

## Decisions

- **The card reads the About note:** `title` stays the page heading, `photo` is the picture and `description` is the one-line introduction, which is then also the page's meta description. No new kind of property is invented.
- **Social links are a `socialLinks` list in the About note,** plain web addresses; the site names each from its domain. This keeps Obsidian the source of truth. Alternatives: the site settings (not editable in Obsidian), or `label: address` pairs (more to type).
- **The card shows the site's author name** from the site settings, under the "About" heading.
- **The photo is cropped to a circle from its center.** The author crops the picture to suit; there is no focus setting.
- **The body loses the old picture and caption.** The card shows the picture once, with the author's name as its description for screen readers.
- **The author wrote the words,** so the page stays `human-written` and no draft from notes was needed. Contents are turned off (`toc: false`) for a page this short.

## Risks / Trade-offs

- [The old topic links are gone] -> Writing and its Topics view, in the header, list them all.
