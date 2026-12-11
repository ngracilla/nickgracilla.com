## Context

- Remote: `https://gitlab.com/nkg-projects/www.nickgracilla.com.git`. `gh` is signed in as `ngracilla`.
- GitLab has `master`, `try-hextra` and `main`. `main` is a single trial commit from the iPad with no history in common with `master`.
- A pattern search of all history on 2026-12-11 found no live secrets. It is not a guarantee.
- The README says Netlify is accessed by signing in with GitLab.
- Obsidian Git has automatic commit and push turned off.
- `openspec/` and `.claude/` are untracked. `posts/ai-impacts-business-consulting/` is an untracked draft that involves another person.

## Goals / Non-Goals

**Goals:**
- Same site, same Netlify project and domain, deploying from GitHub.

**Non-Goals:**
- Rewriting history, renaming `master`, or moving other repositories.
- GitHub Actions. Netlify keeps doing the builds.

## Decisions

### 1. Push `master` only
`main` and `try-hextra` stay in the archived GitLab repository.

### 2. Keep the branch name `master`
Netlify and the author's devices already use it.

### 3. Relink the existing Netlify project
Change the linked repository in the project's settings, which keeps the domain, DNS, environment variables and deploy history.
- *Alternative: a new Netlify project.* Would require moving the domain.

### 4. Licenses follow weekendtripnotes
`LICENSE` (MIT) and `CONTENT-LICENSE.md`.

### 5. Commit planning files and the AI draft
`openspec/` and `.claude/` are committed, but not `.claude/settings.json` or `settings.local.json`. The AI consulting draft is committed as a draft, at the author's choice (2026-12-11).

## Risks / Trade-offs

- [Losing Netlify access] → Add an email or GitHub login to Netlify before changing anything on GitLab.
- [Commit history exposes the author's email address] → Accepted unless the author objects before the first push; rewriting history is the alternative.
- [First build from GitHub fails] → The previous deploy stays live; relink to GitLab if it can't be fixed.
- [A device keeps pushing to GitLab] → Update each remote, then archive GitLab so such pushes fail visibly.

## Migration Plan

Prepare files, create the repository and push, relink Netlify, verify a deploy, update devices, archive GitLab. Rollback before archiving: relink Netlify to GitLab.
