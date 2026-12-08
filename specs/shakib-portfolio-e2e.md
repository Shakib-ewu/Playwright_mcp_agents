# End-to-End Test Report: Sakib Sarkar Portfolio

**Target:** https://shakib-ewu.github.io/
**Executed:** 2026-12-08, Google Chrome on Windows, automated with Playwright
**Scope:** navigation, interactive controls, contact form, links, responsive layout, keyboard basics, 404 page, basic SEO and load timing, page text

## 1. Summary

The core journeys work: navigation, skills tabs, theme switch, mobile menu, resume file and 404 page. One high-impact layout defect hides **Resume** and the **theme switch** on mid-sized screens. The other findings are text errors and small accessibility and SEO gaps.

**Recommendation:** fix BUG-01 before sharing the portfolio widely, then correct the text errors.

| Test cases | Pass | Fail | Not verified | Not run |
|---|---|---|---|---|
| 28 | 18 | 5 | 2 | 3 |

| Defects | High | Medium | Low |
|---|---|---|---|
| 6 | 1 | 1 | 4 |

## 2. Test cases

| ID | Area | Steps | Expected | Actual | Status |
|---|---|---|---|---|---|
| TC-01 | Load | Open the homepage | Content appears, no console errors | Loaded; no errors on the homepage | Pass |
| TC-02 | Navigation | At 1440px, click each of the 7 nav links | Matching section scrolls into view and URL hash updates | All 7 worked | Pass |
| TC-03 | Navigation | Click "Scroll to top" | Page returns to the top | Scroll position 0 | Pass |
| TC-04 | Skills | Click each of the 5 skill tabs | Tab is selected and its skills show | All 5 worked | Pass |
| TC-05 | Skills | Focus a tab, press Arrow Down | Focus moves to the next tab | Moved to "Frameworks" | Pass |
| TC-06 | Theme | Click the theme switch | Theme changes | Light theme applied | Pass |
| TC-07 | Theme | Reload after switching | Choice is remembered | Light theme kept | Pass |
| TC-08 | Mobile menu | At 390px, open the menu | All sections and Resume are listed | 7 links and Resume | Pass |
| TC-09 | Mobile menu | Press Escape | Menu closes | Closed | Pass |
| TC-10 | Mobile menu | Choose "Projects" | Section shows and menu closes | As expected | Pass |
| TC-11 | Contact | Send with an empty box | Validation message | "Write a message first." | Pass |
| TC-12 | Contact | Send spaces only | Validation message | "Write a message first." | Pass |
| TC-13 | Contact | Send a message with network blocked | Email app is requested | Status "Opening your email app…" | Pass |
| TC-14 | Contact | Check the draft the email app opens | Correct recipient and message | Not captured by automation | Not verified |
| TC-15 | Resume | Request `/resume.pdf` | PDF is served | 200, `application/pdf`, 29 KB | Pass |
| TC-16 | Links | Request every unique external link | Link resolves | Most returned 200; LinkedIn (999), Facebook (400) and ResearchGate (403) refused the automated request | Not verified |
| TC-17 | 404 | Open a missing URL | Friendly 404 with a way home | "Page Not Found" and "Go Home" | Pass |
| TC-18 | Layout | 1080px, 1280px, 1440px, 1920px | Full header visible | Visible | Pass |
| TC-19 | Layout | 769px to 1024px | Resume and theme switch reachable | Both off-screen; no menu button | **Fail** |
| TC-20 | Layout | 320px to 768px | No sideways scrolling; menu available | Page does not scroll sideways; menu available | Pass |
| TC-21 | Keyboard | Press Tab on load | "Skip to Content" appears, then focus moves through the header | As expected | Pass |
| TC-22 | Accessibility | Inspect the mobile menu button | It announces open or closed state | No `aria-expanded` | **Fail** |
| TC-23 | SEO | Inspect headings | Main heading (H1) is the name or role | H1 is "Hi, my name is" | **Fail** |
| TC-24 | SEO | Inspect meta tags, social image, robots and sitemap | Present and served | Description and social tags present; `og.jpeg`, `robots.txt` and sitemap return 200; no canonical link | **Fail** |
| TC-25 | Content | Proofread the page text | No errors | Several errors (section 4) | **Fail** |
| TC-26 | Cross-browser | Repeat in Firefox and Safari | Same behaviour | | Not run |
| TC-27 | Devices | Repeat on a real phone and tablet | Same behaviour | | Not run |
| TC-28 | Audit | Contrast and full accessibility audit (axe or Lighthouse) | No serious violations | | Not run |

## 3. Defects

### BUG-01: Resume and theme switch are unreachable on mid-sized screens (High)

- **Steps:** open the site in a window about 900px wide and look at the right end of the header.
- **Expected:** Resume and the theme switch are visible, or a menu button provides them.
- **Actual:** the nav links fill the header, "Contact" is cut off, and both controls are off-screen. There is no menu button and no horizontal scroll.
- **Range:** Resume is hidden from 769px to 1024px. The theme switch is hidden from 769px to about 1078px. Widths include the scrollbar.
- **Impact:** visitors on tablets or half-screen windows cannot open the resume from the header.
- **Suggested fix:** use the mobile menu up to about 1080px, or reduce the nav spacing at these widths. Source code was not reviewed.
- **Evidence:** `.playwright-mcp/portfolio-900.png`

### BUG-02: Text errors (Medium)

See section 4. These matter on a QA portfolio, where readers look for attention to detail.

### BUG-03: Menu button does not announce its state (Low)

Add `aria-expanded` to the "Menu" button and update it when the menu opens or closes.

### BUG-04: Main heading is the greeting (Low)

"Hi, my name is" is the H1 and "Sakib Sarkar" is an H2. Make the name the H1; the visual style can stay the same.

### BUG-05: No canonical link (Low)

Add `<link rel="canonical" href="https://shakib-ewu.github.io/">`.

### BUG-06: Resume opens differently on mobile (Low)

The header link opens the PDF in a new tab; the mobile menu link opens it in the same tab. Make them consistent. Found by inspecting the link attributes.

## 4. Text corrections

| Section | Current | Suggested |
|---|---|---|
| About | I break software for living | I break software for a living |
| About | QA Developer | Use the same title as the header, "SQA Engineer" |
| About | What happens if user does this instead? | What happens if a user does this instead? |
| About | planning next adventure | planning my next adventure |
| Experience | Shopify themes customization and backened testing | Shopify theme customization and backend testing |
| Sea Bags | e-commerce journeys catalog, Account | e-commerce journeys: Catalog, Account |
| Sea Bags | PDP.Implemented | PDP. Implemented |
| Sea Bags | improving deployment. | improving deployment confidence. |
| Projects | Javascript / Github Actions | JavaScript / GitHub Actions |
| Online News Portal | Authors also have the ability to validate or delete other authors | Check the facts: this may be an admin ability |

## 5. Observations

- **Load timing (one run, fast connection):** first contentful paint 172 ms, load event 228 ms, 44 requests, about 437 KB measured. Cross-origin files may not be counted. This is not a performance audit.
- **Icon dependency:** skill icons load from `simple-icons@latest` on a CDN. Pin a version so an upstream change cannot remove an icon.
- **Images:** the headshot, project images and skill icons loaded and had alt text.

## 6. Safety

No message was sent. All network requests were blocked while the contact form was tested.
