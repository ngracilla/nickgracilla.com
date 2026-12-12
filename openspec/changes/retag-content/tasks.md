## 1. The pages and the check

- [x] 1.1 Derive each tag's address, name and section from the notes (`src/lib/content/tags.ts`); use them on the home page, topic pages and feeds; with tests
- [x] 1.2 Section the Topics page
- [x] 1.3 Warn in the build about posts with no tags or more than three, and tags filed two ways, with tests
- [x] 1.4 Add a highlighted Topics link at the top of `/posts/`

## 2. Retag

- [x] 2.1 Retag every post with nested tags, changing no other line
- [x] 2.2 Update the topic link on the About page and the style guide's tag example
- [x] 2.3 Add the retired tags' addresses to the URL check's allowed list

## 3. Docs and verify

- [x] 3.1 Document nested tags in the README, and remove the backlog item
- [x] 3.2 Tests, `astro check`, build (no tag warnings) and URL check pass; no links to retired tags remain
- [x] 3.3 At commit time, commit the tag edits on their own and add that commit to `updated-ignore.txt`
