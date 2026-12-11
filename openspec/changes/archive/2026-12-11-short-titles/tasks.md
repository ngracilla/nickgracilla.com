## 1. Property and helper

- [x] 1.1 Add optional `shortTitle` to the posts schema and a `listTitle` helper; test that it returns the short title, the full title when empty or absent, and never an empty string

## 2. Lists

- [x] 2.1 Use `listTitle` in `PostRows` and `PostCard`; verify in a build that a post with a short title shows it on the home page, `/posts/`, a tag page and "Related", and keeps its full title on its own page, in the feed and in search

## 2b. Template and dates

- [x] 2.2 Add a blank `shortTitle` to the Obsidian post template and to every existing post; make "Updated on" ignore commits that change only `shortTitle`; verify by a temporary commit that no post's date moved

## 3. Document

- [x] 3.1 Add `shortTitle` to the README property table, and to the style guide's property list if that change has landed
- [x] 3.2 Run tests, type-check, build and URL check
