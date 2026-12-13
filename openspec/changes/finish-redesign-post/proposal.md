## Why

The redesign post (`redesigning-this-site`, still a draft) was written on 2026-12-11. The site has changed since, so parts of the post describe pages that no longer exist. It can't be published as it stands.

## What Changes

Correct what is no longer true, and open with why the move happened (added by the author during apply: Hugo broke again, after the Astro rebuild of weekendtripnotes.com). No new sections about later work (navigation, footer, About, Projects).

- **After section:** retake the three screenshots (home day, home night, article on a phone), and rewrite their alt text and the sentence saying the home page "introduces me, offers a few posts I picked, and stops". The home page now has an introduction, Lately, Highlights and Projects.
- **Home page intentions** ("It will introduce me..."): check against the current page and adjust only what is wrong.
- **Short answer:** the post lists "a short answer near the top of how-to posts" as part of what the redesign does. No post has one. Reword it as an intention not yet carried out.
- **Cropping section:** the home page cards are gone (covers now show as small 3:2 thumbnails in rows), and the line saving automatic cropping "for the optimization work" is out of date, since that work is done and did not add it.
- **Font weight:** "135 to 175 KB" is re-measured and corrected if wrong.
- **Tag code sample:** the `tagSlug` shown is simpler than the site's real one. Show the real one.
- **README backlog:** the item asks for palette, type and screenshots that the draft already has. Reword it to what remains.

During apply the author also asked for editing beyond corrections: a tighter analytics summary without the list of all posts, renamed headings ("The redesign vision", "User research", "Farewell, Hugo") the research section moved after the vision, and "Design concepts" listing Workbench, Trattoria, then Field guide, and a new "Hello, Astro" section after "Farewell, Hugo", with "What I chose", "Colors", "Cropping photos" and "Tags" removed (which supersedes the cropping and tag-sample corrections below).

Also added at the author's direction: a "Creating a Mark" section with `mark.png`, and one site change, which hides a page's "Updated" date when it is not later than its publish date (code, tests, README, and the site-theme and ai-disclosure specs edited directly).

Claude drafts the changed wording; the author edits it. The post stays `draft: true` and keeps `ai: ai-drafted`. Publishing (and choosing the post's date) is the author's step, outside this change.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. This changes one post, its pictures and a backlog line; no site behavior changes (`skip_specs: true`).

## Impact

- `blog-nickgracilla/posts/redesigning-this-site/`: the note and three `after-*.png` files.
- `README.md`: one backlog line.
- No code, specs or dependencies.
