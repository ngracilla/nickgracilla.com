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
