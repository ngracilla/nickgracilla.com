## 1. Feature list and check

- [ ] 1.1 Add `src/lib/content/features.ts` listing each content feature with the marker its example contains; add a test that fails, naming the feature, when the guide lacks a marker; verify by temporarily removing one example
- [ ] 1.2 Confirm `/styleguide/` is absent from search, feeds, tag pages and the sitemap in a built `dist/`

## 2. The guide

- [ ] 2.1 Rewrite the Typography part: headings 1-6, paragraphs, bold, italic, inline code, links, lists (ordered, unordered, nested), blockquote with attribution, rule, table; remove the Hugo shortcode and Go template examples
- [ ] 2.2 Write the Content features part: every callout type, the short answer, steps, footnote, math, diagram, code in TypeScript, YAML, shell and HTML, image, link to another note; each with its Markdown source beside the result
- [ ] 2.3 Write the Page properties part, matching the README table
- [ ] 2.4 Verify in a browser, in light and dark and at phone width, that every example is readable and nothing scrolls sideways

## 3. Connect and document

- [ ] 3.1 Link the guide from the colophon's Design section
- [ ] 3.2 Add a README line: a new content feature needs an example in the style guide and an entry in the feature list
- [ ] 3.3 Run tests, type-check, build and URL check
