## 1. From the author

- [x] 1.1 Get the theme folder for each of the fourteen projects, offering suggestions if asked; verify the list is recorded before any note is moved

## 2. Project notes

- [x] 2.1 Read project notes at any depth, with their properties, status and theme; verify unit tests cover nesting, a note with no theme, and a blank or unknown status
- [x] 2.2 Resolve `posts` wikilinks; verify tests cover a bare name, a path, a label, a broken link, and a draft or unlisted post
- [x] 2.3 Extend the vault check (properties, duplicate names, pictures, broken links); verify each problem has a test
- [x] 2.4 Add `templates/project.md`; verify a test fails if it lacks a property

## 3. The page

- [x] 3.1 Build `/projects/` with cards and the "Updated" date; verify in Chromium and WebKit, light and dark, at 320, 390 and 1100 pixels
- [x] 3.2 Add theme filtering; verify by keyboard and pointer, and that every card shows with JavaScript off

## 4. Content

- [x] 4.1 Split the page into project notes in the chosen folders; verify all fourteen appear with their wording kept

## 5. Check

- [x] 5.1 Update the README; run the tests, `astro check`, the build and `check:urls`; verify all pass with the expected four missing URLs
