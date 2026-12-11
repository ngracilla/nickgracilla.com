## Why

`hugo server` fails on the author's Mac: Homebrew upgraded Hugo to 0.171.1, which has removed features that Hextra v0.9.4 and one `gist` shortcode still use. The Astro migration needs a working local copy of the current site to compare against.

## What Changes

- Pin an older Hugo (extended) for this repository, so the local build matches what Netlify builds and Homebrew upgrades no longer affect it.
- Record the same version in `netlify.toml` as `HUGO_VERSION`.
- No changes to content, layouts, theme or Hugo configuration. The Hugo errors are not debugged or fixed.

## Capabilities

### New Capabilities
(none; tooling only, `skip_specs: true`)

### Modified Capabilities
(none)

## Impact

- New `.tool-versions` file; `netlify.toml` gains a `[build.environment]` entry.
- The next push triggers a Netlify build that uses the pinned version.
- Temporary: all of it is removed at the Astro cutover.
