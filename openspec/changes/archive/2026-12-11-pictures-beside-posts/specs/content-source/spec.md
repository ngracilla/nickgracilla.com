## ADDED Requirements

### Requirement: Pictures live beside their posts
Every picture a note shows (in its text, as its `cover`, or as a page's `photo`) SHALL be a file in the same folder as that note. Notes MUST NOT point at `/img/...`, `/uploads/...` or any other file under `public/`, and MUST NOT use a picture hosted on the web. The folder `public/` SHALL hold only site files (icons, link-preview images and the like), never post pictures. A picture used by more than one note SHALL be a copy in each note's folder.

#### Scenario: A picture dropped into public
- **WHEN** a note refers to `/img/photo.jpg`, or a picture is added under `public/img` or `public/uploads`
- **THEN** the build fails and names the note or file and says pictures belong beside the post

#### Scenario: A picture on the web
- **WHEN** a note shows a picture from a web address
- **THEN** the build fails, naming the note and the address

#### Scenario: A picture beside its post
- **WHEN** a note shows `![](photo.jpg)` and `photo.jpg` is in the note's folder
- **THEN** the build accepts it and publishes it in sizes suited to each screen

### Requirement: Heavy pictures are reported
The build SHALL warn, naming each file, about a picture beside a note that `npm run images` would shrink (wider than 1600 pixels, or a heavy full-color PNG), and MUST NOT fail because of it.

#### Scenario: A camera original
- **WHEN** a 4000-pixel photo is added beside a post
- **THEN** the build succeeds and lists the file as heavy, with the command that shrinks it
