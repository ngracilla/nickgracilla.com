# repository Specification

## Purpose
Defines where the site's source lives, what is publicly visible and reusable, and how changes reach the live site.

## Requirements

### Requirement: Public repository on GitHub
The site's source SHALL be in a public GitHub repository that keeps the history of the `master` branch.

#### Scenario: History preserved
- **WHEN** the GitHub repository's `master` is compared with the GitLab `master` at the time of the move
- **THEN** every commit is present

### Requirement: No secrets published
The repository and its history MUST NOT contain passwords, access tokens or private keys.

#### Scenario: Scan before publishing
- **WHEN** the history is scanned before the first push
- **THEN** no live secret is found

### Requirement: Separate licenses for code and content
The repository SHALL license its code under MIT and SHALL state that posts, photos and other content are all rights reserved.

#### Scenario: Reader checks reuse rights
- **WHEN** someone opens the repository
- **THEN** they find a code license and a content license that say which files each covers

### Requirement: Push publishes the site
A push to `master` on GitHub SHALL trigger a Netlify build, and a failed build MUST leave the previous deploy live.

#### Scenario: Successful push
- **WHEN** a commit is pushed to `master`
- **THEN** Netlify builds and publishes it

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
