## ADDED Requirements

### Requirement: Statistics page
The site SHALL have a statistics page at `/stats/` that publishes how the site performs: Lighthouse scores and timings before and after optimization, and the weight of key pages. It SHALL NOT report counts about the content (posts, words, pictures). Every figure SHALL show the date it was measured, and the page SHALL say that these are lab measurements, not those of real visitors. It SHALL be linked from the colophon (not from the footer), appear in the sitemap, and its numbers MUST come from the recorded results, not be typed in.

#### Scenario: Reading the results
- **WHEN** a reader opens the statistics page
- **THEN** they see each audited page's scores and timings, with the baseline beside the latest result, and the date they were measured

#### Scenario: Updating the numbers
- **WHEN** the author runs the audit and rebuilds
- **THEN** the page shows the new results with no other edit

#### Scenario: Finding it
- **WHEN** a reader looks for how the site is measured
- **THEN** the colophon links to the statistics page
