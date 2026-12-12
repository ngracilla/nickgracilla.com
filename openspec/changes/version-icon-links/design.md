## Context

`Base.astro` links four files in `public/` by fixed paths. Netlify serves them to be revalidated, so ordinary caching is not the problem; Safari's separate favicon store is.

## Goals / Non-Goals

**Goals:** a changed icon gets a new address without anyone remembering to do it.
**Non-goals:** versioning the icons listed inside `site.webmanifest` (hand-written; installed apps) or the link-preview image; renaming files.

## Decisions

- **A query tag, `/favicon.svg?v=1a2b3c4d`**, from a hash of the file, worked out at build time. Rejected: a number typed in `Base.astro`, which is easy to forget; fingerprinted file names, which would break direct requests for `/favicon.ico`.

## Risks

- Browsers decide when to refresh their icon stores. A new address is the usual way to prompt it, but it cannot be guaranteed, and can only be checked in Safari after a real icon change.
- The first deploy gives every icon a new address once.
