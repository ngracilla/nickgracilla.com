## 1. The `featured` property

- [x] 1.1 Add `featured` to the project schema and property list; verify unit tests cover true, false, blank and another value (with its warning)
- [x] 1.2 Add `featured` to the changes that do not move "Updated" dates; verify with a test in the `updated.ts` tests
- [x] 1.3 Add `featured: false` to `templates/project.md` and to every project note, changing nothing else in them; verify the diff is one added line per note and the build has no property warnings

## 2. Home page

- [x] 2.1 Reorder to introduction, Lately, Highlights, Projects; verify in the built page
- [x] 2.2 Add the featured projects section with its rows, order and "All projects" button; verify with a test of the ordering and by building with and without a featured project
- [x] 2.3 Replace the Highlights cards with rows and small pictures, and remove the unused card component; verify a favorite without a cover lines up
- [x] 2.4 Show the About note's photo; remove `photo` from the home note and its property list, and delete `home/nick-headshot.jpg`; verify the build and that the style guide's picture still shows

## 3. Docs and checks

- [x] 3.1 Update the README (home page, projects, "Updated" dates) and the style guide's property lists; verify the tests pass
- [x] 3.2 Check the page at 1280, 800 and 320 pixels, light and dark, in Chromium and WebKit, and that each project link lands on its card; verify no sideways scrolling
- [x] 3.3 Run `astro check`, the tests, the build and `npm run check:urls`; verify only the expected four URLs are missing
