## Context

- Netlify deploys `ngracilla/nickgracilla.com` `master`. The build command (`hugo`) and publish folder (`public`) are set in the Netlify dashboard; `netlify.toml` holds only `HUGO_VERSION` and the security headers.
- `try-astro` is not pushed. It is ahead of `master` and not behind it, so it can be fast-forwarded.
- On `try-astro`, `public/` holds source files and the build goes to `dist/`. The dashboard's publish folder would be wrong for it.
- `npm run build` already fails on missing images and broken note links. Astro needs Node 22.23.4 or later.
- "Updated on" dates come from `git log`, skipping two migration commits listed by SHA in `src/site/updated-ignore.txt`.
- The Netlify project also has a Simple Analytics extension, while the site includes the script itself.

## Goals / Non-Goals

**Goals:**
- What is previewed is exactly what goes live.
- Going back to the Hugo site takes minutes.

**Non-Goals:**
- Changing what the site looks like or contains.
- Changing DNS, domain or hosting provider.

## Decisions

### 1. Build settings in `netlify.toml`
Set `command = "npm run build"`, `publish = "dist"` and `NODE_VERSION = "26.12.1"` (the version used locally), and drop `HUGO_VERSION`. The file overrides the dashboard, so the branch builds Astro while `master` still builds Hugo.
- *Alternative: change the dashboard.* It applies to every branch, so `master` would break until the merge.

### 2. Preview through a pull request
A pull request from `try-astro` gets a deploy preview with no dashboard changes.
- *Alternative: enable a branch deploy for `try-astro`.* Needs a dashboard setting that is useless after the cutover.

### 3. Remove Hugo before the cutover, in the same pull request
The preview then proves the site builds without those files. Rollback does not depend on them being present (see Migration Plan).
- *Alternative: remove them later.* Leaves two sets of layouts and config to confuse.

### 4. Fast-forward `master`; never squash or rebase
The ignore list names commits by SHA, and `git log --follow` relies on the rename being its own commit. Squashing or rebasing would make every post claim it was updated on the cutover date. Merge locally with `git merge --ff-only` and push; GitHub then marks the pull request merged.
- *Alternative: GitHub's merge button.* Its squash and rebase options rewrite SHAs.

### 5. Verify git history on the preview, fix only if needed
Compare "Updated on" for known posts on the preview (`obsidian-is-my-hugo-cms`: March 29, 2025; `nine-herb-charm`: July 11, 2026). If Netlify's checkout is shallow, run `git fetch --unshallow` at the start of the build command.

### 6. One analytics script
Count script tags on the preview and the live page. If the extension adds a second, the author turns the extension off, keeping the script in the code where it is visible.

## Risks / Trade-offs

- [The live site breaks after the cutover] → In Netlify, republish the last Hugo deploy and lock it; then revert on `master` at leisure.
- [A preview behaves differently from production, e.g. analytics extension] → Repeat the checks on the live site.
- [A post is added on `master` before the cutover, in the old `index.md` layout] → The fast-forward refuses; merge `master` into `try-astro`, rename the post, and preview again.
- [Another clone, such as the iPad, still has the old layout] → Pull there before writing; the one-file-per-folder check rejects a stray `index.md`.

## Migration Plan

1. Configure Netlify build and remove Hugo files on `try-astro`.
2. Push, open the pull request, check the preview.
3. Author approves.
4. Tag the current `master` as `last-hugo`, fast-forward `master`, push.
5. Check the live site.

**Rollback:** publish the previous deploy in the Netlify dashboard (immediate). To return the code too, revert the changes on `master` or branch from `last-hugo`. The dashboard's old `hugo` / `public` settings are left in place until the new site has been confirmed, so a reverted `master` builds as before.
