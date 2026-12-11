## 1. The mark and its assets

- [x] 1.1 Put the chosen tagline, "A personal field guide to specific things", in `src/site/site.config.ts` for the site image
- [x] 1.2 Add the mark's geometry as one source (five-petal and three-petal forms, palette colors) and `scripts/identity.mjs` with `npm run identity`, which writes the favicon SVG, ICO, PNG sizes, home-screen icon, app icons and the site image into `public/`; verify by running it and opening each file
- [x] 1.3 Remove the Hextra icon files and rewrite `site.webmanifest` with the site's name and palette colors; verify no file or field still says Hextra

## 2. Header

- [x] 2.1 Show the mark beside the site name in `Header.astro` as inline SVG colored from the palette, with transparent gaps between petals; verify light and dark, at desktop and phone width, and over the page gradient

## 3. Link previews

- [x] 3.1 Add a post preview endpoint `/og/<post>.jpg` that crops a local cover to 1200x630 around `coverFocus`, adds the site badge, and stays under 1 MB; verify with a very large cover (the wild ginger post) and a cover beside its post (the herb garden)
- [x] 3.2 Emit the preview and card tags from `Base.astro` (image, image alt, site name, type, large-image card, site handle, and article date for posts); verify the built HTML for the home page, a list page, a post with a cover, a post without one, and a post with a remote cover
- [x] 3.3 Add tests for the tag logic (which image each kind of page gets) and for the focus-to-crop mapping

## 4. Document and ship

- [x] 4.1 Remove "Logo and favicon" and "Site unfurl image" from the README backlog; add a short section on regenerating the assets and changing the tagline
- [x] 4.2 Add the mark's story and credit to the colophon; (Author) review
- [x] 4.3 Run tests, type-check, build and URL check; check the tab icon at 16 pixels in a real browser in light and dark
