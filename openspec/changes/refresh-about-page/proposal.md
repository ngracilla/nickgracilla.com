## Why

The About page is a short intro, a photo and two paragraphs of topic links. It does not point to Projects, offers only X for contact, and no longer says well who its author is now.

## What Changes

- An intro card opens the page: a small round photo, the name, a one-line introduction, and social links listed in the note.
- New words under the card, written by the author.
- A new photo, supplied by the author.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `site-pages`: the About page opens with an intro card.
- `content-source`: the About note has a `photo` property, like the home note, and a `socialLinks` list.

## Impact

- `blog-nickgracilla/about/` (note and photo)
- `src/pages/[page].astro`, a new card component, `src/content.config.ts`, `src/lib/content/properties.ts`, `src/lib/markdown/vault-check.ts`
- `src/lib/content/social.ts` (naming links)
- The About page's "Updated" date moves, as it should for a real rewrite.
