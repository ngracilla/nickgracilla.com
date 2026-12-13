## 1. From the author

- [x] 1.1 The author writes the new text in the note (in place of notes to draft from); verify the note holds it

## 2. Intro card

- [x] 2.1 Let the About note carry `photo` (schema and property check) and add it to the note; verify tests cover a missing `photo` on About and the build warns of nothing
- [x] 2.2 Add the profile links to the site settings; verify `astro check` passes
- [x] 2.3 Build the card on `/about/`; verify in Chromium and WebKit, light and dark, at 320, 390 and 1100 pixels, with and without a `description`

## 3. Words

- [x] 3.1 Replace the old words, picture and caption with the author's text and one-line introduction; verify every link resolves and `ai` matches who wrote it
- [x] 3.2 Swap in the new photo once it is in the folder; verify the card shows it and no unused picture remains

## 4. Check

- [x] 4.1 Run the tests, `astro check`, the build and `check:urls`; verify all pass with the expected four missing URLs
