## ADDED Requirements

### Requirement: Nested tags from the notes
The notes SHALL be the only list of tags: the site SHALL NOT keep a separate one. A note SHALL write a tag nested under its section (`technology/astro`), or bare where the tag is its own section (`travel`). The section's name SHALL come from the part before the slash and the tag's name from the part after it, hyphens as spaces, first letter capitalized and other capitals as typed. Addresses and post headers SHALL use the last part, lowercased. The build SHALL warn, naming the post, about a published post with no tags or more than three, and about a tag filed differently from most posts that use it, and SHALL NOT fail for any of these.

#### Scenario: A nested tag
- **WHEN** a post has `technology/DevOps`
- **THEN** its header shows `#devops`, linking to `/tags/devops/`, and the topic is named "DevOps" under "Technology"

#### Scenario: A new tag
- **WHEN** a post is given a tag no other post has
- **THEN** it appears on the Topics page under its section with no other file changed

#### Scenario: A tag filed two ways
- **WHEN** one post writes `astro` where others write `technology/astro`
- **THEN** the build succeeds and warns, naming the post and the tag

#### Scenario: Untagged post
- **WHEN** a published post has no tags
- **THEN** the build succeeds and warns, naming the post

#### Scenario: Retagging the existing posts
- **WHEN** the existing posts are retagged
- **THEN** no post's "Updated" date changes
