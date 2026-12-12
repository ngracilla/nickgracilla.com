## Why

Safari keeps favicons in its own store, keyed by their address. After the icons changed, it went on showing the old one, because the address was the same.

## What Changes

- The four icon links in every page's head carry a version tag: `favicon.ico`, `favicon.svg`, `apple-touch-icon.png` and `site.webmanifest`.
- The tag is made from each file's contents by the build, so it changes only when that file does.
- The backlog item leaves the README.

## Capabilities

### New Capabilities

None.

### Modified Capabilities
- `site-theme`: icon addresses change when the icon does.

## Impact

- Code: `src/theme/layouts/Base.astro` and a small helper with a test.
- Docs: README.
- The files in `public/` keep their names and addresses; `npm run identity` is unchanged.
