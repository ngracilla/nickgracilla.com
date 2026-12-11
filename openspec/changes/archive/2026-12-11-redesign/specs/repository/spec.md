## MODIFIED Requirements

### Requirement: Serving behavior is preserved
The deployed site SHALL answer unknown addresses with the site's "not found" page and a 404 status, and SHALL send the security headers the site sent before.

#### Scenario: Home page
- **WHEN** a reader requests `/`
- **THEN** the home page is served without a redirect

#### Scenario: Unknown address
- **WHEN** a reader requests an address that does not exist
- **THEN** the response has status 404 and shows the site's "not found" page

#### Scenario: Security headers
- **WHEN** any page's response headers are inspected
- **THEN** they include the frame, content-type and permissions protections defined in the repository
