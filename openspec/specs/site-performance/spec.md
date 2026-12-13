# site-performance Specification

## Purpose
How heavy a page may be, how pictures, fonts and styles are delivered, and how the site is measured with Lighthouse, so the site stays fast as it grows.

## Requirements

### Requirement: Page weight
Pages SHALL be light enough to load quickly on a phone. A page's transferred size, measured on the home page, the post list and a post with a cover, SHALL stay under 1.5 MB, and no single image served on a page MUST exceed 600 KB.

#### Scenario: The home page
- **WHEN** the home page is loaded with an empty cache
- **THEN** it transfers less than 1.5 MB in total, including every cover on the page

#### Scenario: A post with a huge original
- **WHEN** a post's cover is a multi-megabyte photograph
- **THEN** readers receive a version sized for the place it is shown, and the full-size original is not sent

### Requirement: Images are sized for where they appear
Covers shown small in a list SHALL be served at about the size shown, covers and pictures on a post page at no more than the width of the reading column at twice the pixel density, and every image SHALL declare its dimensions so the page does not shift as it loads. Every picture in a post MUST be sized by the build (none is served as the author saved it), and a picture MUST keep its proportions and its `coverFocus` crop.

#### Scenario: A card cover
- **WHEN** a post with a cover appears under "Highlights"
- **THEN** the image sent is about the small picture's size and is cropped around the post's `coverFocus`

#### Scenario: Every post picture is sized
- **WHEN** any post is built
- **THEN** each of its pictures is published in several widths with the dimensions declared, and none is copied unprocessed from `public/`

#### Scenario: Old image addresses
- **WHEN** a note still uses an old picture address such as `/img/photo.jpg`
- **THEN** the build fails instead of serving the picture unprocessed, and says to put the picture beside the post


### Requirement: Slim fonts and styles
The site SHALL ship only the font files its pages can use (Latin letters), and SHALL load the math stylesheet only on pages that contain math. Fingerprinted files under `/_astro/` SHALL be served with a one-year cache lifetime.

#### Scenario: A page with no math
- **WHEN** a page without math is loaded
- **THEN** the math stylesheet and its fonts are not requested

#### Scenario: Return visit
- **WHEN** a reader returns and the site has not changed
- **THEN** its fingerprinted styles, scripts and fonts come from the browser cache

### Requirement: Measured with Lighthouse
The site SHALL have a repeatable audit that runs Lighthouse on a fixed set of pages, on phone and desktop settings, and records performance, accessibility, best-practices and SEO scores, the main timings, and page weight, with the date and Lighthouse version, in a file kept in the repository. The first results SHALL be recorded before any optimization so that later results can be compared with them.

#### Scenario: Running the audit
- **WHEN** the author runs the audit
- **THEN** the results for each page are written to the committed file, replacing the latest results and keeping the baseline

#### Scenario: Scores hold up
- **WHEN** the optimized site is audited
- **THEN** performance, accessibility, best-practices and SEO scores are each 90 or higher on every audited page on desktop, and performance is at least 80 on phone settings
