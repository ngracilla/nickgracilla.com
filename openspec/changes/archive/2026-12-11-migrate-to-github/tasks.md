## 1. Prepare

- [x] 1.1 (Author) Add a non-GitLab login to Netlify; verify by signing out and back in with it
- [x] 1.2 Scan the full history of `master` for secrets with a dedicated scanner such as gitleaks; verify there are no live findings
- [x] 1.3 (Author) Confirm the drafts, unlisted posts and commit email address are acceptable to publish
- [x] 1.4 Add `LICENSE` and `CONTENT-LICENSE.md`; verify the content license names `blog-nickgracilla/` and `static/`
- [x] 1.5 Remove account and login details from `README.md`; verify no email address or login method remains
- [x] 1.6 Commit these with `openspec/` and `.claude/`; verify local settings are not included (the AI consulting draft is committed as a draft, at the author's choice)

## 2. Move

- [x] 2.1 (Author approves) Create public `ngracilla/nickgracilla.com` and push `master`; verify the commit count matches
- [x] 2.2 Point `origin` at GitHub; verify `git fetch` and `git push` work
- [x] 2.3 (Author) Relink the Netlify project to the GitHub repository; verify a deploy succeeds and the live site is unchanged

## 3. Finish

3.1 (updating Working Copy on iPad and other clones) was moved to the README backlog by the author on 2026-12-11.

- [x] 3.2 (Author) Archive the GitLab repository; verify it shows as read-only
