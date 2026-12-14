# Backlog

## Open

- **Resume as a component-driven content system.** Rebuild the resume from reusable pieces (roles, projects, skills) that produce the web page, my LinkedIn and SEI profile text, and printable PDF resumes.
- **Write about AI and writing.** A blog post on AI writing and how it affects the writing and engineering of this site, to go with the [AI disclosure](https://www.nickgracilla.com/ai/).
- **Sitemap and unlisted pages.** Decide the rule: the sitemap now leaves out every unlisted page, which removed the colophon as well as the style guide. Should it list only some, and should unlisted posts stay in? Then record the rule in the specs.
- **A content section for single ideas.** A new section of the site for short pieces that each hold one idea, apart from the posts.
- **Photo gallery.** A series of pictures in a post that readers flip through. Decide how to mark a gallery in Obsidian so it can be made on the iPad and still shows its pictures there. Weekend Trip Notes wants one too, so it could be the first shared component.
- **Share Astro components with weekendtripnotes.com.** Keep the components both sites use in one place, so a fix or a design change is made once.
- **Image captions.** A way to caption covers and pictures in a post's text. The old site had captions for two pictures that are now covers: "The edge of town in Sorano, Italy." (edge cases) and "The Tomb of Tut Ankh Amun, Luxor, Egypt, by Nick Gracilla 2019." (legacy CMS). In post text, `nick-birthday` uses italic lines under its pictures for now.
- **Explain search in the colophon.** Show how search works, from the index the build makes to the results a reader sees.
- **Short answers on how-to posts.** Give each how-to post a short answer at the top, so a reader with a specific question sees it first.
- **Clean pictures on commit.** A photo pasted on the iPad keeps where it was taken, and the repository is public. A git hook on the Mac would shrink large pictures and remove location data from all of them as they're committed; a Netlify step would be too late. Decide what to do about pictures already committed.

## Can't fix

- **Safari shows the old favicon** to people who visited the previous site. Safari keeps its own copy, and nothing the site sends has made it fetch a new one. See [the findings](safari-favicon-caching.md).

## Done

Newest first, dated by the commit that finished the item. The plans behind most changes are in [openspec/changes/archive](../openspec/changes/archive/).

### 13 December 2026

- **Refresh the home page.** Introduction, latest posts, highlights and featured projects.
- **Easier project dates in Obsidian.** `start` and `end` are Date properties with a date picker, and the existing dates are converted to `YYYY-MM-DD`.
- **Validate publishing from the iPad.** Changed to editing on the iPad with Obsidian Sync and publishing from the Mac; a test post with a photo arrived on the Mac. See [Editing on the iPad](editing-on-ipad.md).
- **Finish the redesign post.** Published as `redesigning-this-site`.
- **Projects page as a mini content library.** Now a board of project cards.
- **Refresh the About page.**
- **Redesign the primary navigation.** The header on desktop and phone, including where Topics belongs.
- **Clean up old post properties** left over from earlier CMSs. The build now warns about unused and missing ones.
- **Add the color system to the style guide.**

### 12 December 2026

- **Redesign the footer.** Tagline and technical pages on the reading column.
- **Retag all content.** Topics are now built from the notes' nested tags.
- **Fail the build on any picture outside its post's folder.**
- **AI-use ranking for writing.** Done as the [AI disclosure](https://www.nickgracilla.com/ai/) label on each post. The blog post about it is still open.
- **Version the icon links.** Tried, then removed: it didn't make Safari fetch the new favicon. See [the findings](safari-favicon-caching.md).

### 11 December 2026

- **Move the site from Hugo to Astro.**
- **Put the Astro site live** on Netlify and remove Hugo.
- **Move the repository to GitHub.**
- **Fix the local Hugo build** by pinning the Hugo version.
- **Rebuild the style guide.**
- **Move Cloudinary images into the repo.** Every picture now sits beside its post.
- **Optimize page weight and speed.**
- **Site statistics page.**
- **Logo and favicon.** The lotus mark and the site's own icons.
- **Site unfurl image.**
- **Short titles for lists.**
- **A real home page.**
- **Redesign.** The Field guide theme.
- **Check analytics isn't counted twice.**
- **Validate the RSS feed.**
- **Fix the empty RSS feed.**

### The Hugo site, 2024 to February 2025

- Recover header images on blog detail pages.
- Sort mobile navigation sensibly, using weight.
- Implement authors on blog pages and remove the hover link on non-links.
- Improve the Observatory security scores.
- Move to Obsidian: link handling, a template with Templater, content as page bundles, and front matter changed from TOML to YAML.
- Upgrade Hugo to 0.143.1.
