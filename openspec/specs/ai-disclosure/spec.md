# ai-disclosure Specification

## Purpose
Tells readers plainly how much AI was involved in the writing: a self-reported level under each title, and a page that explains the levels.

## Requirements

### Requirement: Four-level scale
The site SHALL describe how AI was involved in the writing with four self-reported levels, read from the top with the first true one applying: Human-written (every word is the author's; spelling and grammar tools are fine), AI-edited (the author wrote it; AI critiqued, tightened or rewrote some sentences), AI-drafted (AI wrote a draft from the author's notes; the author rewrote it), AI-written (AI wrote it on the author's direction; the author reviewed it and stands behind it). The label SHALL cover the writing only, not images, and the site SHALL NOT detect or score AI use.

#### Scenario: Valid level
- **WHEN** a post or page sets `ai` to one of `human-written`, `ai-edited`, `ai-drafted` or `ai-written`
- **THEN** the build succeeds and that level is shown

#### Scenario: Unknown level
- **WHEN** a post or page sets `ai` to any other non-empty value
- **THEN** the build succeeds, the post or page is shown as Human-written, and the build warns, naming the file and the allowed values

#### Scenario: Empty value
- **WHEN** a post or page has `ai:` with no value
- **THEN** it is treated as absent and the build succeeds

### Requirement: Default level
Every existing post SHALL carry `ai` (initially `human-written`) and `ai_note`, added without moving its updated date. A post with no `ai` value SHALL be shown as Human-written, taken from one site-wide setting. A page with no `ai` value SHALL show no badge.

#### Scenario: Unlabelled post
- **WHEN** a post has no `ai` property
- **THEN** its header shows the Human-written badge

#### Scenario: Unlabelled page
- **WHEN** a page such as the colophon has no `ai` property
- **THEN** its header shows no AI badge

#### Scenario: Changing the default
- **WHEN** the site-wide default is changed
- **THEN** every unlabelled post shows the new level without any post file being edited

### Requirement: Labelled site documents
The colophon, the style guide and the statistics page SHALL be labelled AI-written, and the repository's README SHALL state near its top that it is AI-written.

#### Scenario: Reading a labelled page
- **WHEN** a reader opens `/colophon/`, `/styleguide/` or `/stats/`
- **THEN** its header shows the AI-written badge

#### Scenario: Reading the README
- **WHEN** someone opens the README in the repository
- **THEN** a line near the top says it is AI-written

### Requirement: Header badge
A post or page that has a level SHALL show a badge directly below the date line, or below the title where there is no date line: a meter that always shows four bars (filled: Human-written 4, AI-edited 3, AI-drafted 2, AI-written 0), the level name, the `ai_note` text if present, and a link to `/ai`. The badge SHALL be small and muted, SHALL be visible without hover, and SHALL carry its meaning in text, not in the meter alone. It SHALL NOT be indexed for search or added to feeds.

#### Scenario: Badge with a note
- **WHEN** a post has `ai: ai-edited` and `ai_note: AI tightened my draft`
- **THEN** its header shows "AI-edited", the note and a link to `/ai`

#### Scenario: Meter reads without sight
- **WHEN** the badge is read by a screen reader
- **THEN** the level name and meaning are announced and the meter is not

#### Scenario: Not a search hit
- **WHEN** a reader searches for "Human-written"
- **THEN** posts do not match merely because they carry the badge

### Requirement: AI disclosure page
`/ai/` SHALL be a stable, short page titled "AI Disclosure", labelled Human-written, with a short answer, why the author discloses, and the four levels in the author's own words. It SHALL show when it was last updated, if that is after its publish date, and SHALL be reachable from the footer and from every badge.

#### Scenario: Reaching the page
- **WHEN** a reader selects a badge or the footer's AI disclosure link
- **THEN** `/ai/` opens
