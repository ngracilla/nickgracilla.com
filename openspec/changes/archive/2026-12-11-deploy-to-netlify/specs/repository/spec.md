## ADDED Requirements

### Requirement: Build settings live in the repository
The repository SHALL state how the site is built, which output is published and which tool versions are used, so that each branch builds with its own settings regardless of what is entered in the hosting dashboard.

#### Scenario: Preview of a branch
- **WHEN** a pull request is opened against `master`
- **THEN** Netlify builds that branch with its own settings and gives it a preview address, leaving the live site unchanged

### Requirement: Serving behavior is preserved
The deployed site SHALL redirect `/` to `/posts/`, SHALL answer unknown addresses with the site's "not found" page and a 404 status, and SHALL send the security headers the site sent before.

#### Scenario: Home page
- **WHEN** a reader requests `/`
- **THEN** they are redirected to `/posts/`

#### Scenario: Unknown address
- **WHEN** a reader requests an address that does not exist
- **THEN** the response has status 404 and shows the site's "not found" page

#### Scenario: Security headers
- **WHEN** any page's response headers are inspected
- **THEN** they include the frame, content-type and permissions protections defined in the repository

### Requirement: Deployed dates match history
"Updated on" dates in the deployed site SHALL match those of a build made from the full git history.

#### Scenario: Old post
- **WHEN** a post not edited since before the migration is viewed on the deployed site
- **THEN** it shows its old date, not the date of the migration or of the deploy

### Requirement: Visits counted once
Each page view on the live site SHALL be reported to analytics once.

#### Scenario: Live page
- **WHEN** a live page is loaded
- **THEN** the analytics script is loaded exactly once
