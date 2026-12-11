# nickgracilla.com

My blog, projects and resume: [www.nickgracilla.com](https://www.nickgracilla.com). Written in Obsidian, built with [Astro](https://astro.build), hosted on Netlify. The story of how it's made is on the [colophon](https://www.nickgracilla.com/colophon/) (source: `blog-nickgracilla/colophon/colophon.md`).

> **Not live yet.** The Astro site is on the `try-astro` branch. `master` still builds the Hugo site until the cutover.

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
| `npm run clean` | Clear caches and `dist/`, if the dev server looks stale |

## Writing in Obsidian

The vault is `blog-nickgracilla/`, and the site reads it in place.

- **New post:** use the Templater "post" template. It asks for a name and creates `posts/<slug>/<slug>.md` as a draft. The folder name is the URL: `/posts/<slug>/`. Keep the post's images in the same folder, one Markdown file per folder.
- **Pages:** `about`, `projects`, `resume`, `colophon` and `styleguide`, each at `<name>/<name>.md`. A new page also needs its name added to `PAGE_NAMES` in `src/lib/markdown/references.ts`.
- **Post list introduction:** `home/home.md`.
- **Sign-off:** `signoff/signoff.md` appears at the end of every post. Edit it once and every post changes.
- **Publish:** set `draft: false`, commit and push.

### Properties

| Property | Effect |
| --- | --- |
| `title`, `date` | Required (pages only need `title`) |
| `description` | Shown in lists and search engines; otherwise the post's opening is used |
| `tags` | Each gets a page and an RSS feed |
| `cover` | Image shown above the post |
| `draft` | Not published |
| `unlisted` | Published, but not in lists or feeds |
| `excludeSearch` | Left out of search |
| `toc: false` | No table of contents |
| `noindex`, `canonical` | For search engines |

Anything else is ignored.

### Formatting

- **Links to other posts:** ordinary relative Markdown links, as Obsidian writes them.
- **Callouts:** `> [!NOTE]`, also `TIP`, `IMPORTANT`, `WARNING`, `CAUTION`.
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

- `src/theme/`: layouts, components and styles. Colors and widths are in `styles/tokens.css`.
- `src/site/`: this site's name, navigation and links (`site.config.ts`), and the commits that "Updated on" dates ignore (`updated-ignore.txt`).
- `src/lib/`: reading the vault, feeds, Markdown plugins and build checks.
- `src/pages/`: one file per kind of page.
- `public/`: files served as they are (images written as `/img/...` and `/uploads/...`).

## Backlog

- **A real home page.** `/` only redirects to `/posts/`.
- **Redesign.** Make it my own, now that the theme is in this repo. Try kepano's [Flexoki](https://stephango.com/flexoki) colors.
- **Logo and favicon.** The icons are still Hextra's defaults.
- **Mobile navigation.** Revisit how the navbar works on a phone.
- **Move Cloudinary images into the repo.** Older posts load images from a former employer's account.
- **Clean up old post properties** left over from earlier CMSs.
- **Check analytics isn't counted twice.** The site includes the Simple Analytics script, and Netlify's Simple Analytics extension may add it too.
- **Validate the RSS feed.** After the Astro site is deployed, run `/posts/index.xml` through an online feed validator. So far only its structure has been checked locally.
- **Validate publishing from the iPad.** Point Working Copy (and any other clones) at the GitHub repository, then check that a test edit deploys.

## OpenSpec

Planned work goes through OpenSpec (`/opsx:explore`, `/opsx:propose`, `/opsx:apply`, `/opsx:archive`). `openspec/specs/` says what the site promises; `openspec/changes/` holds work in progress.

## License

Code is MIT-licensed (`LICENSE`). Posts and photos are all rights reserved (`CONTENT-LICENSE.md`).
