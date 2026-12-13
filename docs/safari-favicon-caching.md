# Safari keeps showing an old favicon

Status: can't fix from the site. Investigated 12 December 2026.

## The problem

After the site moved to its current theme, Safari on macOS and iOS kept showing the previous theme's favicon, a black hexagon, on devices that had visited the old site.

## What we checked

| Check | Result |
| --- | --- |
| Icon files on the live site | Same as the repo; the ICO and home-screen icon looked at are the lotus |
| The old icon on the live site | Not found; the old dark icon returns 404 |
| Cache headers on `/favicon.ico` | `max-age=0, must-revalidate`, so browsers are told to recheck |
| Safari on macOS, dev server, links tagged `?v=…` | Old icon still shown |
| Safari on macOS and iOS, live site, links tagged `?v=…` | Old icon still shown |
| Safari on iOS, `/?fresh=1` (a page address not visited before) | Old icon still shown |
| Safari that never visited the old site | Not tested; the iOS Simulator would not start |

## What we tried

The build added a tag made from each icon file's contents to the four icon links (`favicon.svg?v=abd8c71c`), so a changed icon had a new address. It did not make Safari fetch the new one, so it was removed. The change is in `openspec/changes/archive/2026-12-12-version-icon-links`.

## Why Safari holds on

Found in sources:

- WebKit, the open-source engine, can [ask the app that embeds it whether to load each icon](https://github.com/WebKit/WebKit/blob/main/Source/WebKit/UIProcess/Cocoa/IconLoadingDelegate.mm). Safari itself is closed source.
- WebKit's [icon loader](https://github.com/WebKit/WebKit/blob/main/Source/WebCore/loader/icon/IconLoader.cpp) sets no expiry or refetch timer.
- Safari on macOS keeps icons in [its own database](https://doubleblak.com/blog/favicons), under `~/Library/Safari/Favicon Cache`, linking page addresses to saved icons.
- We found nothing from Apple or WebKit saying when a saved icon is replaced.

Inferred from those and the tests, not confirmed:

- Safari declines to load an icon for a site it already has one for, so neither cache headers nor new addresses reach it.
- A page address it has not seen falls back to the icon saved for the site.
- New file names would likely make no difference. Not tested.

## Who is affected

People who visited the old site in Safari. The old copy should be replaced eventually, but there is no known schedule. New visitors should see the lotus (untested, see above).

On your own devices, you can force it: on macOS, quit Safari and move `~/Library/Safari/Favicon Cache` to the Trash; on iOS, clear Safari's history and website data. We have not confirmed either removes this icon. Visitors can't be asked to do this.

A Home Screen shortcut keeps the icon it was saved with; remove it and add it again.

## Sources

The WebKit files were read directly. The DoubleBlak page and user reports such as [this Apple Community thread](https://discussions.apple.com/thread/256247215) were seen only as search summaries. Advice to version the icon address comes mostly from informal blogs.
