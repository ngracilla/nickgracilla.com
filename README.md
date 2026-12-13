# nickgracilla.com

*This README is [AI-written](https://www.nickgracilla.com/ai/).*

My blog, projects and resume: [www.nickgracilla.com](https://www.nickgracilla.com). Written in Obsidian, built with [Astro](https://astro.build), hosted on Netlify. The story of how it's made is on the [colophon](https://www.nickgracilla.com/colophon/) (source: `blog-nickgracilla/colophon/colophon.md`).

- Analytics: simpleanalytics.com
- DNS: Netlify DNS
- Domain name registrar: name.com

## Running the site

Node 22.23.4 or later. Run `npm install` once, then:

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server on <http://localhost:4321>, drafts included. Search doesn't work here. |
| `npm run build` | Production build to `dist/`, drafts excluded, plus the search index |
| `npm run preview` | Serve `dist/` on <http://localhost:4321> |
| `npm test` | Unit tests |
| `npm run check` | Type-check |
| `npm run check:urls` | After a build: confirm every URL the Hugo site served still exists |
| `npm run identity` | Redraw the favicon, app icons and the site's link-preview image into `public/` (see below) |
| `npm run audit` | After a build: run Lighthouse on six pages and record the results in `src/site/metrics.json` (the first run is the baseline; `-- --baseline` resets it). The [statistics page](/stats/) shows them |
| `npm run images` | Shrink pictures in the vault that are wider than 1600 px, in place (safe to rerun; originals stay in git history) |
| `npm run check:images` | List pictures over 600 KB |
| `npm run clean` | Clear caches and `dist/`, if the dev server looks stale |

## Writing in Obsidian

The vault is `blog-nickgracilla/`, and the site reads it in place.

- **New post:** use the Templater "post" template. It asks for a name and creates `posts/<slug>/<slug>.md` as a draft. The folder name is the URL: `/posts/<slug>/`. Keep the post's images in the same folder, one Markdown file per folder (see [Pictures](#pictures)).
- **Pages:** `about`, `ai`, `projects`, `resume`, `colophon` and `styleguide`, each at `<name>/<name>.md`. A new page also needs its name added to `PAGE_NAMES` in `src/lib/markdown/references.ts`.
- **Style guide:** `styleguide/styleguide.md` shows every style and writing feature, linked from the colophon. When you add a content feature (a photo gallery, say), add an example to it **and** an entry to `src/lib/content/features.ts`; a test fails if the guide lacks an example for any listed feature.
- **Home page:** the introduction is the text of `home/home.md`, beside the About page's `photo`. Below it come the three newest posts, your favorite posts and your featured [projects](#projects).
- **About page:** the card at the top shows `about/about.md`'s `photo` (cropped to a circle from its center) and `description`, and its `socialLinks`: one web address per line, shown in that order and named from the site.
- **Projects:** one note per project under `projects/`; see [Projects](#projects).
- **Favorites:** give a post `favorite: 1`, `2`, `3`… to show it under "Highlights" on the home page, in that order.
- **AI disclosure:** every post shows a small label under its date saying how AI was involved in the writing, linking to `/ai/` (`ai/ai.md`). A post without `ai` is Human-written (`aiDefault` in `src/site/site.config.ts`); a page shows a label only when it has `ai`. The levels, read from the top, first true one wins: `human-written`, `ai-edited`, `ai-drafted`, `ai-written`. It covers the words, not pictures.
- **Sign-off:** `signoff/signoff.md` appears at the end of every post. Edit it once and every post changes.
- **Publish:** set `draft: false`, commit and push to `master`. Netlify builds and deploys it, using the settings in `netlify.toml`.

### "Updated" dates

A post or page's "Updated" date is the date of its last saved change in git (a **commit**), not of when you last typed in the file. Until you commit an edit, the date doesn't move.

- **Posts and pages** show "Updated" only when that date is on a later day than their `date`.
- **Pages** show it, or their `date` if no commit counts.
- **Projects** takes the newest date from `projects.md` and the project notes.

#### Changing something without moving the date

Some changes never move it, so just commit them as usual:

- changing only `featured`, `favorite`, `shortTitle`, `cover`, `coverFocus`, `ai` or `ai_note`;
- replacing a picture file with a new one of the same name.

Anything else does: retagging, changing other properties, fixing layout, moving or renaming a note, adding a picture to a post. To stop one of these from moving the date, add the commit to a skip list, `src/site/updated-ignore.txt`. Every commit has an ID (its **hash**), and the site ignores the IDs in that list when it works out dates. It takes two commits, because the ID doesn't exist until the first one is saved:

1. Commit the change on its own, with no edits that should be dated.
2. Copy that commit's ID.
3. Paste the ID on a new line in `src/site/updated-ignore.txt`, and commit that.

Each commit publishes the site, so it may briefly show the new date until the second one has built. Don't amend or rebase the first commit afterwards: that changes its ID.

#### On an iPad

This all works in Safari, on [GitHub](https://github.com/ngracilla/nickgracilla.com), signed in.

1. **Make the change.** Open the note (for a post: `blog-nickgracilla` → `posts` → the post's folder → the `.md` file). Tap the pencil, edit, then tap **Commit changes…**, keep "Commit directly to the `master` branch" and confirm.
2. **Copy its ID.** Go back to the repository's front page and tap the **commits** link above the file list. Your change is at the top: tap the copy icon on its row ("Copy full SHA").
3. **Add it to the list.** Open `src` → `site` → `updated-ignore.txt`, tap the pencil, paste the ID on a new line at the bottom, and commit the same way.

Each file edited this way is its own commit, so several notes need one ID each. Make the edit on GitHub only, not in Obsidian as well. Back on the Mac, run "Pull" from the Obsidian Git plugin before editing again.

#### On the Mac

After committing the change, `git rev-parse HEAD` prints its ID. If `npm run dev` is running, restart it to see the new list.

### Projects

Each project is its own note, shown as a card on `/projects/`. Create one with the `templates/project.md` template, which asks for a name and a theme folder. `projects/projects.md` is the page's introduction.

The folder a note sits in is its theme: `projects/culinary/baking/sourdough.md` shows as Culinary / Baking. Move the note to re-file it.

```yaml
title: Home Automation
vision: A house I can talk to.
status: active        # idea, active, paused or done
start: 2024-01-15     # optional; shown as month and year
end:
posts:
  - "[[home-automation-part-1-requirements]]"
featured: false       # true shows it on the home page
draft: false
```

The text below the properties is the card's description; the card shows the title, the vision, then the description.

- **Status** is set by hand, and dates don't change it. The page lists Ideas, Active, Done, then Paused. A blank or unknown value counts as `idea`, with a build warning.
- **Posts** are listed by hand as wikilinks. A link to a post that doesn't exist fails the build; draft and unlisted posts are left off.
- **Featured:** tick `featured` to show the project's title and vision on the home page, whatever its status, until you untick it. Newest start date comes first. With none ticked, the home page has no Projects section.
- **File names** must differ across all folders.
- **Text only:** a picture in a project note fails the build.

### Properties

These are for posts and pages; projects have their own, above.

| Property | Effect |
| --- | --- |
| `title`, `date` | Required (pages only need `title`) |
| `shortTitle` | Optional shorter title for the home page and every list (posts list, topics, related). The post itself, search and feeds keep the full title. Every post carries it blank; adding it doesn't affect "Updated". |
| `description` | Shown in lists and search engines; otherwise the post's opening is used |
| `tags` | One to three, nested under a section (`technology/astro`), or bare where the tag is its own section (`travel`). Notes are the only list of tags: the Topics page takes its sections from the part before the slash and each name from the part after it (hyphens as spaces, first letter capitalized, other capitals as typed, so `technology/AI`). Addresses and post headers use the last part, lowercased (`#ai`, `/tags/ai/`). Each tag gets a page and an RSS feed; posts sharing tags are listed as "Related". The build warns about a post with no tags or more than three, and a tag filed two ways. |
| `cover` | Image shown above the post, and as a small picture on the home page if it's a favorite. Name a file in the post's folder (`cover: mary.jpg`); see [Pictures](#pictures). |
| `coverFocus` | Where the subject is, so small pictures crop around it: `top`, `center 20%` or `30% 15%`. Run `npm run crops -- <post>` to compare options. |
| `favorite` | A number: shown on the home page, in that order |
| `draft` | Not published |
| `ai` | How AI was involved in the writing: `human-written`, `ai-edited`, `ai-drafted` or `ai-written`. Blank means Human-written on a post and no label on a page. An unrecognized value shows as Human-written, with a build warning. |
| `ai_note` | One short line shown beside the label, such as `AI tightened my draft` |
| `unlisted` | Published, but not in lists or feeds |
| `excludeSearch` | Left out of search |
| `toc: false` | No table of contents |
| `noindex`, `canonical` | For search engines |

Every post and page, the home page included, carries every property above, blank where unused; the template stamps them. The build warns about one that is missing, or one the site doesn't use.

Anything else is ignored.

### Formatting

- **Links to other posts:** ordinary relative Markdown links, as Obsidian writes them.
- **Callouts:** `> [!NOTE]`, also `TIP`, `IMPORTANT`, `WARNING`, `CAUTION`.
- **The short answer:** near the top of a how-to post, give searchers the answer first:

  ```markdown
  > [!TIP] The short answer
  > Uninstall Homebrew, install it again, then reinstall your tools.
  ```

- **Math:** between `$$`. Single dollar signs are left as text.
- **Diagrams:** a `mermaid` code block.
- **Color swatches:** a `colors` code block, one color a line as `--name: what it is for`. Swatches and values for light and dark come from `src/theme/styles/tokens.css`; the style guide must list every color there.
- **Numbered steps:** wrap headings in these markers, each on its own line with a blank line around it. Obsidian hides them. `###` headings are numbered; a block with none numbers its `####` headings, for steps that belong under a `###` section.

```markdown
%% steps %%

### First thing

How to do it.

### Second thing

%% /steps %%
```

The build fails, naming the file, on a missing image, a link to a note that doesn't exist or is still a draft, or an unclosed steps marker.

## Code layout

- `src/theme/`: layouts, components and styles. Colors (light and dark), fonts, title softness and widths are in `styles/tokens.css`; a test checks that the colors stay readable. The background gradient is in `styles/base.css`, and the font files are imported in `layouts/Base.astro`.
- `src/site/`: this site's name, tagline, navigation and links (`site.config.ts`; the header lists the links in that order, and on a narrow screen puts them in a menu), the mark's drawing (`mark.ts`), and the commits that "Updated on" dates ignore (`updated-ignore.txt`).
- `src/lib/`: reading the vault, feeds, Markdown plugins and build checks.
- `src/pages/`: one file per kind of page.
- `public/`: the site's own files, served as they are: icons, `robots.txt` and the link-preview images. No post pictures; the build fails if one is added.

## Pictures

**The rule: a picture goes in the folder of the post that shows it, next to the note. Nowhere else.** The build makes every picture beside a note the right size for each screen (several widths, WebP), and it enforces the rule: it **fails**, naming the note or file, if a note points at `/img/...` or any other site path, shows a picture from a web address or from outside its own folder (`../`), or if a picture file sits anywhere in the vault other than a post's or page's folder, or in `public/`.

- **In a post:** put the file in the post's folder and insert it as usual, `![](photo.jpg)`. In Obsidian, set *Settings, Files and links, Default location for new attachments* to **Same folder as current file** (on the iPad too), so pasted and dragged pictures land there on their own. If several posts use the same picture, each gets its own copy.
- **As the cover:** `cover: photo.jpg` (the file's name, no path), and `coverFocus` if the subject isn't centered.
- **In a row:** put three or more pictures on consecutive lines, with no blank line between them. They sit side by side on a computer and stack on a phone.
- **Pictures on the web:** download them into the post's folder first.
- **Size:** a camera original is fine to drop in. The build **warns** (never fails) about a picture it can shrink; run `npm run images` before committing and it resizes anything wider than 1600 px. It is safe to rerun. `npm run check:images` lists pictures over 600 KB.
- **Site files:** `public/` holds only the icons and link-preview images made by `npm run identity`, and `robots.txt`.

## Speed

The build does most of the work: the home page's small pictures are made at their own size, fonts are Latin only (`src/theme/styles/fonts.css`), and the math stylesheet loads only on notes that contain `$$`.

### Measuring it: `npm run audit`

Runs [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview) on six pages of the built site and records the results for the [statistics page](/stats/).

1. `npm run build` (the audit reads `dist/`, so build first; it stops with a message if there is none).
2. `npm run audit`. It takes a few minutes and prints one line per page and setting. It serves `dist/` itself on port 4398 and uses the Chromium that Playwright installed, so nothing else needs to be running.
3. `npm run build` again, so the statistics page picks up the new numbers, then commit `src/site/metrics.json` and push.

What it does:
- Audits the home page, the post list, a post with a cover (herb garden), a post with a huge photo (wild ginger), a post with no cover and the colophon. The list is `PAGES` at the top of `scripts/audit.mjs`; if you rename or remove one of those posts, change it there.
- Runs each page twice: Lighthouse's phone settings (a mid-range phone on a slow connection) and its desktop settings. It records the four scores (performance, accessibility, best practices, SEO), the timings (first and largest contentful paint, blocking time, layout shift, speed index), and the page's weight and request count.
- Writes `src/site/metrics.json` with two parts: `baseline`, the first run, taken before any optimization, and `latest`, which each run replaces. The baseline is kept so the page can show before and now. `npm run audit -- --baseline` makes the current run the new baseline (do that only to start over).

Reading the results: these are lab measurements from this computer, not real visitors', and a score can move a few points between runs. The targets are a home page under 1.5 MB, desktop scores of 90 or more on every page, and phone performance of 80 or more. If a figure drops, check for a new large picture with `npm run check:images`.

When to run it: after a change that could affect speed (new fonts or scripts, a different layout, a big new picture), and now and then if you want the page's date to be recent. Nothing breaks if you don't; the page just shows the date of the last run.

## Mark, icons and link previews

The mark is drawn once, in `src/site/mark.ts`. The header draws it inline. Every icon in `public/` (favicons, home-screen and app icons) and the site's link-preview image `public/og/site.jpg` are made from it by `npm run identity`, which also reads the name and tagline in `src/site/site.config.ts`. After changing the mark, the palette, the name or the tagline, run it and commit the files it writes. `site.webmanifest` is written by hand and holds the palette colors.

A post's link preview is its own cover, cropped to 1200x630 around `coverFocus` with a small badge, and made during the build as `/og/<post>.jpg`. Posts with no cover, or a cover that is a web address, share the site image. `npm run crops` shows how a cover crops on a card.

## Backlog

- **Resume as a component-driven content system.** Rebuild the resume from reusable pieces (roles, projects, skills) that produce the web page, my LinkedIn and SEI profile text, and printable PDF resumes.
- **Finish the redesign post.** Draft is `redesigning-this-site`: author review and publish.
- **Write about AI and writing.** A blog post on AI writing and how it affects the writing and engineering of this site, to go with the [AI disclosure](https://www.nickgracilla.com/ai/).
- **Sitemap and unlisted pages.** Decide the rule: the sitemap now leaves out every unlisted page, which removed the colophon as well as the style guide. Should it list only some, and should unlisted posts stay in? Then record the rule in the specs.
- **Validate publishing from the iPad.** Point Working Copy (and any other clones) at the GitHub repository, then check that a test edit deploys.
- **A content section for single ideas.** A new section of the site for short pieces that each hold one idea, apart from the posts.
- **Share Astro components with weekendtripnotes.com.** Keep the components both sites use in one place, so a fix or a design change is made once.
- **Image captions.** A way to caption covers and pictures in a post's text. The old site had captions for two pictures that are now covers: "The edge of town in Sorano, Italy." (edge cases) and "The Tomb of Tut Ankh Amun, Luxor, Egypt, by Nick Gracilla 2019." (legacy CMS). In post text, `nick-birthday` uses italic lines under its pictures for now.
- **Explain search in the colophon.** Show how search works, from the index the build makes to the results a reader sees.
- **Short answers on how-to posts.** Give each how-to post a short answer at the top, so a reader with a specific question sees it first.

## Can't fix

- **Safari shows the old favicon** to people who visited the previous site. Safari keeps its own copy, and nothing the site sends has made it fetch a new one. See [the findings](docs/safari-favicon-caching.md).

## OpenSpec

Planned work goes through OpenSpec (`/opsx:explore`, `/opsx:propose`, `/opsx:apply`, `/opsx:archive`). `openspec/specs/` says what the site promises; `openspec/changes/` holds work in progress.

## License

Code is MIT-licensed (`LICENSE`). Posts and photos are all rights reserved (`CONTENT-LICENSE.md`).
