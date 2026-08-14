# Clarivo website quality-assurance report

Status: **passed for handoff**  
Test date: **13 August 2026**  
Scope: the packaged static website before the owner supplies a verified public URL, mailbox and contracting details.

## Results

| Check | Result | Evidence |
|---|---|---|
| HTML structure | Pass | All 16 HTML pages passed `html-validate`; each rendered page has one H1, a non-empty unique title and a description. |
| Local links and assets | Pass | Custom static audit reported zero errors and zero warnings across 16 pages; repository-subpath-relative links are used. |
| CSS syntax | Pass | Production and reference stylesheets passed `csstree-validator`. |
| JavaScript syntax | Pass | `node --check` passed for the site script, public configuration, publication data and configuration utility. |
| Desktop rendering | Pass | Browser review at 1348 CSS pixels found no horizontal overflow on any of the 16 pages. |
| Narrow-mobile rendering | Pass | Browser review inside a 375 CSS-pixel viewport found no horizontal overflow; the navigation collapses correctly and controls remain usable. |
| Primary interactions | Pass | Mobile navigation opens/closes with updated state; light/dark theme persists; publication filters update records and live status; empty enquiry submission is blocked with a useful message. |
| Browser runtime | Pass | No site-origin console errors or warnings were recorded while visiting all pages. |
| Images and attribution | Pass | Every image has alt text; each third-party photograph has a named creator/source, licence link and use record on the image-credits page and in `IMAGE_SOURCES.md`. |
| Integrity review | Pass | No fabricated clients, testimonials, project counts, offices, accreditations, registration numbers, merchant numbers, staff biographies or partner claims are present. Publication types and authorship are labelled. |
| Privacy and payment safeguards | Pass | Initial enquiry warns against sensitive data; no server receives form data; payments are invoice-first and no personal number, merchant code, bank detail, PIN or secret is published. |
| Production wrapper build | Pass | The Sites preview wrapper built successfully; the generated artifact contains the expected ESM Worker entry point and hosting manifest. |
| Lint | Pass | ESLint completed with no reported violations. |

## Manual review completed

- Homepage and core visual system reviewed in light and dark themes.
- Navigation, calls to action, service positioning, publication records, management roles, policy language and payment copy reviewed for consistency.
- The public copy contains no “under construction,” “coming soon,” placeholder-team or draft-payment language.
- The peer-reviewed founder publication DOI, title and author order are represented as a publication record, not as a Clarivo client project.
- The two Clarivo editorial notes are explicitly distinguished from peer-reviewed or empirical research.

## Release conditions still owned by the site owner

These are configuration and governance decisions, not software defects:

1. Confirm the Clarivo name, legal/contracting identity and any registration, tax, privacy or professional obligations with qualified Ugandan advisers.
2. Create and test the public mailbox, then run `tools/configure-site.mjs` with the verified HTTPS URL and email address.
3. Approve the organisational authorship and wording of the two editorial notes before advertising them as Clarivo publications.
4. Activate and verify merchant or bank facilities before placing any payment identity on an invoice.
5. Test the deployed URL on a physical phone, confirm HTTPS/DNS, and retest the email application hand-off.
6. Retain licence evidence if photographs are downloaded and hosted locally.

## Limitations

- Automated and manual checks reduce accessibility barriers but do not certify full WCAG conformance for every assistive-technology combination.
- External image availability depends on Unsplash and Wikimedia Commons until authorised copies are hosted locally.
- The static enquiry form prepares a message in the visitor’s email application; it is not a server-backed form and does not guarantee delivery.
- Legal, tax, privacy, registration and payment-provider compliance require professional or authority-specific confirmation outside this code review.
