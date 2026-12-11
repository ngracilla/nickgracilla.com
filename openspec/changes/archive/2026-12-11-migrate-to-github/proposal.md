## Why

The author wants the site's repository on GitHub, public, as many blogs are. Moving before the Astro migration means branch deploys and cutover are set up only once.

## What Changes

- Create a public GitHub repository, `ngracilla/nickgracilla.com`, with the full history of `master`.
- Add licenses: MIT for code, all rights reserved for content.
- Remove account and login details from the README before it becomes public.
- Point Netlify at the GitHub repository, and update the author's other clones (including Working Copy on iPad).
- Archive the GitLab repository once GitHub deploys work. It is not deleted.

Depends on `fix-local-hugo`, so Netlify's first build from GitHub uses a known Hugo version.

## Capabilities

### New Capabilities
- `repository`: Where the source lives, what is public, how it is licensed, and how a push reaches the live site.

### Modified Capabilities
(none)

## Impact

- Git remotes on every device; Netlify's linked repository and the author's Netlify login (currently through GitLab).
- Everything committed, including drafts, unlisted posts and history, becomes publicly readable.
- No change to the published site.
