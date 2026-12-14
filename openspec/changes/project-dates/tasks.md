## 1. Convert the dates

- [x] 1.1 Build, and keep a copy of `dist/projects/index.html` and `dist/index.html` outside the project to compare against
- [x] 1.2 Rewrite each `M/D/YYYY` value of `start` and `end` under `blog-nickgracilla/projects/` as `YYYY-MM-DD`, changing no other line; verify `git diff` shows only `start:` and `end:` lines and no project date contains a slash
- [x] 1.3 Build again; verify the card dates, the card order and the featured projects on the home page match the copies

## 2. Obsidian

- [x] 2.1 (Author) On the Mac, open a project note, click the icon beside `start`, choose Property type → Date, and do the same for `end`; verify both show a date picker and no value is flagged
- [x] 2.2 (Author) On the iPad, after Sync, verify `start` and `end` show a date picker; set the type there too if not

## 3. Record it

- [x] 3.1 Update the Projects section of `README.md` to say the dates are entered with the date picker; verify the example still matches a real note
- [x] 3.2 When the author asks to commit: commit the note changes on their own, add that commit's hash to `src/site/updated-ignore.txt` in a second commit, and verify the built Projects page shows the same "Updated" date as before
