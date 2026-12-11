# nickgracilla.com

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
| `npm run clean` | Clear caches and `dist/`, if the dev server looks stale |

## Writing in Obsidian

The vault is `blog-nickgracilla/`, and the site reads it in place.

- **New post:** use the Templater "post" template. It asks for a name and creates `posts/<slug>/<slug>.md` as a draft. The folder name is the URL: `/posts/<slug>/`. Keep the post's images in the same folder, one Markdown file per folder.
- **Pages:** `about`, `projects`, `resume`, `colophon` and `styleguide`, each at `<name>/<name>.md`. A new page also needs its name added to `PAGE_NAMES` in `src/lib/markdown/references.ts`.
- **Style guide:** `styleguide/styleguide.md` shows every style and writing feature, linked from the colophon. When you add a content feature (a photo gallery, say), add an example to it **and** an entry to `src/lib/content/features.ts`; a test fails if the guide lacks an example for any listed feature.
- **Home page:** the introduction is the text of `home/home.md`, and its `photo` property is your portrait.
- **Favorites:** give a post `favorite: 1`, `2`, `3`… to show it under "Highlights" on the home page, in that order. Changing it doesn't affect the post's "Updated on" date. Neither do `shortTitle`, `cover` or `coverFocus`.
- **Sign-off:** `signoff/signoff.md` appears at the end of every post. Edit it once and every post changes.
- **Publish:** set `draft: false`, commit and push to `master`. Netlify builds and deploys it, using the settings in `netlify.toml`.

### Properties

| Property | Effect |
| --- | --- |
| `title`, `date` | Required (pages only need `title`) |
| `shortTitle` | Optional shorter title for the home page and every list (posts list, topics, related). The post itself, search and feeds keep the full title. Every post carries it blank; adding it doesn't affect "Updated on". |
| `description` | Shown in lists and search engines; otherwise the post's opening is used |
| `tags` | Each gets a page and an RSS feed. Posts sharing tags are listed as "Related". |
| `cover` | Image shown above the post, and on its card if it's a favorite. Name a file in the post's folder (`cover: mary.jpg`) or a path under `public/` (`/img/photo.jpg`). |
| `coverFocus` | Where the subject is, so cards crop around it: `top`, `center 20%` or `30% 15%`. Run `npm run crops -- <post>` to compare options. |
| `favorite` | A number: shown on the home page, in that order |
| `draft` | Not published |
| `unlisted` | Published, but not in lists or feeds |
| `excludeSearch` | Left out of search |
| `toc: false` | No table of contents |
| `noindex`, `canonical` | For search engines |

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
- **Numbered steps:** wrap `###` headings in these markers, each on its own line with a blank line around it. Obsidian hides them.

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
- `src/site/`: this site's name, tagline, navigation and links (`site.config.ts`), the mark's drawing (`mark.ts`), and the commits that "Updated on" dates ignore (`updated-ignore.txt`).
- `src/lib/`: reading the vault, feeds, Markdown plugins and build checks.
- `src/pages/`: one file per kind of page.
- `public/`: files served as they are (images written as `/img/...` and `/uploads/...`).

## Mark, icons and link previews

The mark is drawn once, in `src/site/mark.ts`. The header draws it inline. Every icon in `public/` (favicons, home-screen and app icons) and the site's link-preview image `public/og/site.jpg` are made from it by `npm run identity`, which also reads the name and tagline in `src/site/site.config.ts`. After changing the mark, the palette, the name or the tagline, run it and commit the files it writes. `site.webmanifest` is written by hand and holds the palette colors.

A post's link preview is its own cover, cropped to 1200x630 around `coverFocus` with a small badge, and made during the build as `/og/<post>.jpg`. Posts with no cover, or a cover that is a web address, share the site image. `npm run crops` shows how a cover crops on a card.

## Backlog

- **Resume as a component-driven content system.** Rebuild the resume from reusable pieces (roles, projects, skills) that produce the web page, my LinkedIn and SEI profile text, and printable PDF resumes.
- **Projects page as a mini content library.** Redesign it so it is itself a small library of what I'm working on, not one long page.
- **Mobile navigation.** Revisit how the navbar works on a phone.
- **Optimize page weight and speed.** Resize large images (some covers are several MB, including on the home page cards) and trim or subset fonts.
- **Finish the redesign post.** Draft is `redesigning-this-site`: add final palette and type details and "after" screenshots, then review and publish.
- **Site statistics page.** Publish data on the site itself: usability, speed of delivery and other metrics (page weight, load times, accessibility scores, size of the site).
- **AI-use ranking for writing.** A tool that rates how much AI was used in each piece of writing, with the rating shown on the post. Pair it with a blog post on AI writing and how it affects the writing and engineering of this site.
- **Sitemap and unlisted pages.** Decide the rule: the sitemap now leaves out every unlisted page, which removed the colophon as well as the style guide. Should it list only some, and should unlisted posts stay in? Then record the rule in the specs.
- **Retag all content.** Review and rework the tags on every post so topics are consistent and useful.
- **Move Cloudinary images into the repo.** Older posts load images from a former employer's account.
- **Clean up old post properties** left over from earlier CMSs.
- **Validate publishing from the iPad.** Point Working Copy (and any other clones) at the GitHub repository, then check that a test edit deploys.

## OpenSpec

Planned work goes through OpenSpec (`/opsx:explore`, `/opsx:propose`, `/opsx:apply`, `/opsx:archive`). `openspec/specs/` says what the site promises; `openspec/changes/` holds work in progress.

## License

Code is MIT-licensed (`LICENSE`). Posts and photos are all rights reserved (`CONTENT-LICENSE.md`).
