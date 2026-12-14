## Why

Project `start` and `end` are typed as free text, mostly as `M/D/YYYY`. Obsidian has a Date property type with a date picker, which would make entry easier, but it stores `YYYY-MM-DD`, so the existing values need converting.

## What Changes

- Convert every project `start` and `end` written as `M/D/YYYY` to `YYYY-MM-DD`: 14 start dates and 4 end dates, in 14 notes.
- Set the Obsidian property type of `start` and `end` to Date. The author does this in Obsidian; settings files aren't edited for them.
- Say in the README that the two dates are entered with the date picker.
- Keep the Projects page's "Updated" date where it is, by listing the conversion commit in `src/site/updated-ignore.txt`.

Not included: a build warning for dates typed in another form. The Date type makes that unlikely, and both forms build.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `content-source`: project `start` and `end` are easier to enter in Obsidian, with a date picker, and are written as `YYYY-MM-DD`.

## Impact

- `blog-nickgracilla/projects/**`: `start` and `end` values only.
- `README.md` (Projects section) and `src/site/updated-ignore.txt`.
- The vault's `.obsidian/types.json`, which git ignores; each device needs the type, by Sync or by hand.
- No code changes.
