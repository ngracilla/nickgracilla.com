## Context

- Local Hugo is 0.171.1 (Homebrew). `.Site.Data` and the `gist` shortcode were removed in 0.156.0, and Hextra's RSS template uses `.Site.Author`, which no longer exists.
- Netlify built the post of 2026-07-24 successfully and it is live. `netlify.toml` sets no Hugo version, so whatever is used is set in the Netlify UI or is Netlify's default.
- `hugo.yaml` requires extended Hugo, 0.143.1 or later. Go 1.27.4 (for Hugo modules) and asdf 0.20.2 are installed.
- `public/` is ignored by git and holds stale output from many old builds.

## Goals / Non-Goals

**Goals:**
- `hugo server` and `hugo` succeed locally and produce a site matching production.

**Non-Goals:**
- Making the site work on current Hugo, or upgrading Hextra.

## Decisions

### 1. Use the version Netlify uses
The author reads it from the latest successful deploy log (or the `HUGO_VERSION` variable in Netlify). **The version is 0.147.7**, from the Netlify deploy log ("Hugo version set to 0.147.7").

### 2. Pin with asdf
A `.tool-versions` file with `hugo extended_<version>`, using the asdf Hugo plugin. The author already manages Node with asdf, and the Homebrew install stays untouched.
- *Alternative: downgrade with Homebrew.* Affects every project and is undone by the next upgrade.
- *Alternative: download a release binary by hand.* Works, and is the fallback if the plugin fails, but nothing records which version the repo needs.

### 3. Pin Netlify in `netlify.toml`
`[build.environment] HUGO_VERSION = "<version>"`. This overrides the UI, so local and hosted builds can't drift. The existing headers stay.

## Risks / Trade-offs

- [The chosen version still fails] → Try the next-newest version below 0.156.0. Don't edit the site to suit a version.
- [The pin changes Netlify's build] → A failed build leaves the current deploy live.
- [Local output differs from production] → Compare the sitemap URL list and a few pages with the live site.
