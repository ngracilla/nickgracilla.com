## Context

`Header.astro` is a flex row that wraps: at 390px it is 93px tall, at 320px 137px. It is sticky on wide screens and static on phones. Links come from `site.nav`. The footer is kept for copyright and technical pages.

## Goals / Non-Goals

**Goals:** a one-row phone header; Topics found from Writing; room for Ideas.
**Non-goals:** the Ideas section; changing the desktop look, addresses or the footer.

## Decisions

- **Order: Writing, Projects, Ideas, About,** in the bar and the menu. Ideas is added with its section.
- **Topics lives inside Writing,** as a second view. The header keeps three links, so Ideas makes four. Rejected: a Topics link in the header.
- **A menu on narrow screens.** Rejected: two rows of links, which would grow with Ideas; a bottom bar.
- **The browser's own popover for the menu.** It gives Escape, tap-outside and focus handling without a script. One set of links and one toggle serve both layouts.
- **The switch point is where four links stop fitting on one row,** about 48rem, not today's 36rem. Adding Ideas then needs no layout change.
- **A small script hides the header on scroll,** on narrow screens only. Without it the header stays in place, which is still usable.
- **The switch is two links,** not a control that redraws one page, so both views keep their addresses.

## Risks

- Links on a phone are one tap further away.
- A hiding header can cover or reveal content as anchors are followed; headings reached from the table of contents must not land under it.
- Browsers from before popover support would show the menu's links always open; they remain usable.
