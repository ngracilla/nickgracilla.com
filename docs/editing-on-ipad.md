# Editing on the iPad

Set up 13 December 2026.

Obsidian Sync moves the vault between the Mac and the iPad. Git only publishes, and only from the Mac. The iPad needs no copy of the repository and no git app.

```mermaid
flowchart LR
    ipad["iPad vault"] <-->|Obsidian Sync| mac["Mac vault<br>blog-nickgracilla/"]
    mac -->|commit and push| github["GitHub"]
    github --> netlify["Netlify"]
```

## What you need

- An Obsidian account with [Obsidian Sync](https://obsidian.md/sync). The Standard plan is enough: the vault was 18 MB on the day of setup. It allows 1 GB of storage and 5 MB per file.
- The remote vault (the copy Sync keeps on Obsidian's servers) and the iPad's vault are both named `blog-nickgracilla`.

## Set up the Mac

With the vault open:

1. **Settings → General → Log in.**
2. **Settings → Core plugins**, turn on **Sync**.
3. **Settings → Files and links**, set the attachment folder to **Same folder as current file**. A picture saved anywhere else fails the build.
4. **Settings → Sync → Choose** beside "Remote vault", then **Create new vault**. Name it, pick a region and set an encryption password. Keep that password: each new device asks for it, and it is separate from the account password.
5. **Create**, then **Connect**. Close the "Start syncing" pop-up for now.
6. Turn on plugin sync, below.
7. **Start syncing**, and wait for "Fully synced".

## Set up the iPad

Start with an empty vault. Don't connect an old copy of the repository.

1. Open Obsidian, choose **Setup Obsidian Sync** and log in.
2. **Connect** to `blog-nickgracilla`, give the local vault the same name, and enter the encryption password.
3. Turn on plugin sync, below.
4. Start syncing, and wait for "Fully synced".
5. Force-quit Obsidian and open it again.

## Turn on plugin sync, on both devices

Plugins don't sync unless asked, and **the iPad needs the switches turned on too**, not only the Mac.

In **Settings → Sync → Vault configuration sync**, turn on:

- **Active community plugin list**
- **Installed community plugin list**

Plugins such as Templater reach the iPad after both devices have synced and the iPad app has restarted. If a plugin is listed but doesn't run, turn off **Restricted mode** under **Settings → Community plugins**.

## Add a photo to a new post

1. Make the post with the Templater "post" template. It asks for a name, creates `posts/<slug>/<slug>.md` and marks it as a draft.
2. In the **Photos** app, open the photo and choose **Share → Copy**.
3. Back in Obsidian, tap where the picture should go and choose **Paste**. The file is saved beside the note, and the link is added for you. In a test it arrived as a full-size `.jpg` named `Pasted image <date and time>.jpg`.
4. Rename it in the file list to something short, such as `bread.jpg`; Obsidian updates the link.
5. To use it as the cover, add the file name to the `cover` property: `cover: bread.jpg`, with no folder path.

To check that Sync works, look on the Mac: the note and the photo should both be in `posts/<slug>/`.

## Before committing a photo

**Run `npm run images` on the Mac first.** A pasted photo keeps the location where it was taken, and the repository holds the file as it is. The command shrinks pictures wider than 1600 px and drops that information as it does. A picture already 1600 px or narrower is usually left alone, location and all.

## Writing on the iPad, publishing from the Mac

Write on either device. When a post is ready, open Obsidian on the Mac, wait for "Fully synced", then set `draft: false`, commit and push.

- **Photos:** the build's image library couldn't read a test `.heic` file. Set **Settings → Camera → Formats** to **Most Compatible**, and convert any `.heic` already in the vault before publishing.
- **Large photos:** Sync Standard won't carry a file over 5 MB. On the Mac, `npm run images` shrinks pictures wider than 1600 px before you commit.
- **One sync service:** don't also put the vault in iCloud or another syncing service. [Obsidian warns](https://obsidian.md/help/sync-notes) of conflicts and corruption.

## Not chosen

- **Git on the iPad** (Working Copy, GitSync.md): the vault is a folder inside the repository, and we couldn't confirm that Obsidian on iPad can open it there.
- **The Obsidian Git plugin:** its [README](https://github.com/Vinzent03/obsidian-git) calls it highly unstable on mobile.
- **Publishing from the iPad:** possible to build, for example as a GitHub Action that fetches the vault with [Obsidian Headless](https://obsidian.md/help/sync/headless) (open beta). Not built.

## Sources

- [Set up Obsidian Sync](https://obsidian.md/help/sync/setup)
- [Sync settings and selective syncing](https://obsidian.md/help/sync/settings)
