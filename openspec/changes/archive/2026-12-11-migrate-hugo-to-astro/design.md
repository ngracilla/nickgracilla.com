## Context

- 65 post folders, each with `index.md`; pages at `about/`, `colophon/`, `projects/`, `resume/`, `styleguide/`; the post list intro in `posts/_index.md`.
- Theme is Hextra v0.9.4 with small overrides in `layouts/`. Its classes are prefixed Tailwind.
- Frontmatter has about 40 keys, many empty or left over from earlier CMSs. `cover` is the image the post layout shows.
- Shortcodes in use: `figure`, `steps`, `cards`/`card`, `callout`, `x`, `gist`, `highlight`.
- Four images referenced by the two Hugo modules posts do not exist.
- `posts/ai-impacts-business-consulting/` (uncommitted draft) holds two Markdown files.
- `/Users/nick/Projects/blogs/weekendtripnotes.com` has working Astro code for vault loading, note links, and image and vault checks.

## Goals / Non-Goals

**Goals:**
- A local production build with every spec met, compared against local Hugo built from `master`.
- Theme code separate from site-specific code.

**Non-Goals:**
- Pixel parity with Hextra.
- Deploying, or changing `netlify.toml`.

## Decisions

### 1. Own components, not a port of Hextra
Write plain `.astro` components with scoped CSS and color/spacing tokens, using the Hugo site as the visual reference. `src/theme/` holds the theme, `src/site/` the identity, `src/lib/` content plumbing.
- *Alternative: port Hextra's CSS.* A poor base for later design work.
- *Alternative: a ready-made Astro theme.* Trades one theme's constraints for another's. Starlight is built for documentation.

### 2. Folder name equals file name equals URL
Rename each post to `<slug>/<slug>.md`, where the slug is the path Hugo serves today. This also renames folders with apostrophes, commas or capitals, and the two folders whose `slug` differs. Dots are kept. The `slug` field is then removed, and the collection ID is the folder name verbatim. Pages become `<name>/<name>.md`; `posts/_index.md` becomes `home/home.md`. The build fails if a post folder holds more than one Markdown file.

### 3. Markdown processor: Sätteri, verified first
Use Astro's default so the weekendtripnotes plugins can be reused. It does not render callouts or math by default, so the first task is a spike covering callouts, math (KaTeX), Mermaid and steps. If any can't be done cleanly, switch to `@astrojs/markdown-remark` with the established remark/rehype plugins and port the reused ones.

**Spike result (2026-12-11): staying on Sätteri.** Math parses natively (`$$` only, so prices like $5 stay text) and renders with KaTeX; callouts, steps and Mermaid each took one small plugin in `src/lib/markdown/`. The style guide page shows all four.

### 4. Mermaid renders in the browser
Load the library only on pages that have a diagram. Build-time rendering would need a headless browser on Netlify.

### 5. Search with Pagefind
Indexes the built HTML, needs no service, and skips pages marked `excludeSearch`.

### 6. "Updated on" from git, ignoring migration commits
Use the last commit that changed each file, following renames and skipping the commits this migration makes (listed in one file). Otherwise every post would show the migration date. The deploy change must confirm Netlify has full history.

### 7. Sign-off is a vault note
`signoff/signoff.md`, rendered by the post layout, with no page of its own. Initial text:

> **I'm Nick**, a management and technology consultant who also bakes, gardens and travels. [More about me](/about/) or find me on [X](https://x.com/nickgracilla).

Remove the hand-written Bluesky sentences from post endings, keeping any post-specific question. Leave other people's links alone.

### 8. Shortcodes become Markdown

| Shortcode | Replacement |
| --- | --- |
| `figure` | image, with the caption in italics below; floats are dropped |
| `cards` / `card` | image with caption |
| `callout` | `> [!NOTE]` |
| `steps` | `%% steps %%` markers |
| `x`, `gist` | a plain link with a short description |
| `highlight` | fenced code block |

### 9. Author comes from site config
Remove `author` and `authors` from all posts and the template. No authors collection or pages.

## Risks / Trade-offs

- [Scripted content edits damage posts] → Separate commits for renames and for edits; the author reviews the diffs.
- [A URL changes unnoticed] → Automated check against `baseline-urls.txt` from `fix-local-hugo`.
- [Posts written on `master` during the migration use the old layout] → Merge `master` often; the one-file-per-folder check catches a returning `index.md`.
- [macOS ignores filename case, Netlify doesn't] → The image check compares case exactly.
- [External Cloudinary images in old posts may disappear] → Not changed here; goes in the backlog.
