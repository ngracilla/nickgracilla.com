## ADDED Requirements

### Requirement: Link previews
Every page SHALL declare a preview image and the tags that social sites and chat apps read (title, description, address, site name, type, a large-image card, and for posts the publication date). The image SHALL be the site's own image, except a post with a cover, which SHALL use that cover cropped to the preview shape around its `coverFocus`. Preview images MUST be small enough to load quickly (under 1 MB), and MUST have a text description.

#### Scenario: A page without a cover
- **WHEN** a link to the home page, a list or any page without a cover is shared
- **THEN** the preview shows the site's image: the mark, the site name and tagline

#### Scenario: A post with a cover
- **WHEN** a link to a post with a local cover is shared
- **THEN** the preview shows that cover, cropped to the preview shape with its subject kept in view, and a small site badge

#### Scenario: A post whose cover is a remote address
- **WHEN** a post's cover is a web address rather than a file in the project
- **THEN** its preview shows the site's image

#### Scenario: A huge cover
- **WHEN** a post's cover file is several megabytes
- **THEN** its preview image is still under 1 MB
