## ADDED Requirements

### Requirement: Icon addresses change with the icon
Each page's links to the favicon (ICO and SVG), the home-screen icon and the web manifest SHALL carry a version tag derived from the linked file's contents. The tag SHALL be made by the build, with no number kept by hand. The files SHALL still be served at their untagged addresses.

#### Scenario: A changed icon
- **WHEN** an icon file changes and the site is built again
- **THEN** pages link it at a new address

#### Scenario: An unchanged icon
- **WHEN** the site is built again without the icon changing
- **THEN** its address is the same as before

#### Scenario: A direct request
- **WHEN** a browser asks for `/favicon.ico` on its own
- **THEN** it gets the icon
