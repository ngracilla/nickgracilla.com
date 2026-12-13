## MODIFIED Requirements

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
