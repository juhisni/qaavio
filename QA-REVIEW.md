# Qaavio website review — 10 October 2026

## Result

No unresolved functional bug was found in the checked scenarios. This is a bounded review, not a guarantee of zero bugs in every browser or environment.

## Fixes

- At the 900px desktop breakpoint, the hero graphic overlapped the description. The description now reserves space for the graphic.
- Opening a section URL directly could leave the page at the top before React mounted. An initial anchor scroll now runs after rendering. Direct production navigation to #expertise and development navigation to #contact were verified; the contact position naturally clamps at the page bottom on tall viewports.
- Contact links now have a 44px minimum touch height and underlines, making them easier to tap and recognise as links.
- Language buttons now have a 44px minimum height and a 32px minimum width.

## Checks performed

- TypeScript and Vite production build passed; git diff whitespace check passed.
- npm audit, including development dependencies: zero known vulnerabilities at review time.
- Finnish and English checked at widths 320, 375, 540, 600, 700, 768, 900, 1024 and 1440px. No horizontal page overflow or hero text/graphic intersection after the fix.
- Visual review of desktop hero/services and mobile hero/about. Production build opened successfully in the Chromium-based in-app browser.
- Language selection changes text, HTML language and document title; English selection survives reload.
- Services, About and Contact navigation updates the correct anchor. Every internal anchor has a target; IDs are unique.
- Keyboard skip link becomes visible on focus and Enter moves focus to the main content.
- Heading structure: one H1, section H2 headings, service/contact H3 headings. Decorative images have empty alternative text; logo link has an accessible name. Language controls expose their selected state.
- Main text colour pairs calculated from CSS: muted text on light 6.84:1, muted text on contact surface 6.45:1, muted text on dark 12.28:1, purple on light 5.82:1, purple on contact surface 5.49:1.
- Local Inter font and displayed images load. No warning/error messages appeared in captured browser logs.
- Email links, telephone URI and user-supplied LinkedIn URL are correctly formed. No email or telephone call was sent.
- Reduced-motion CSS disables smooth scrolling and transitions. Storage access is guarded with try/catch.

## Content and visual assessment

The order—value proposition, services, consultant, contact—is coherent. Quality assurance remains central; technical consulting supports the full development process. Both languages follow the company voice. The personal name appears only in contact details. No exact experience years, previous projects, tools, education, certificates or AI services are shown.

The restrained palette, typography and spacing are consistent with the supplied brand direction. There is some intentional repetition of quality and customer needs across the hero, services and consultant sections. No further content rewrite is necessary for correctness; shortening this repetition would be an optional editorial change.

## Before publication

- Updated 2026-11-28: business ID and registered domicile are populated; address and e-invoice fields have been removed from the site. Confirm current contact details before publication.
- Verify both business email inboxes can receive messages. Correct mailto links do not prove email delivery.
- The logo is reconstructed from the brand board, not an original supplied vector. An exact match cannot be certified without the original artwork.
- Finnish and English currently share a URL. This limits independent English search indexing and language sharing. A separate English URL is optional future work.
- No dedicated social sharing image is configured. Link previews can show title and description, but the graphic preview is not controlled.
- Confirm the production domain and hosting setup; HTTPS, redirects, caching and deployed behaviour have not been tested here.

## Limits

Checked in the in-app Chromium browser, not physical mobile devices, Safari or Firefox. No complete screen-reader session or automated WCAG certification was performed. Narrow layouts were checked; actual browser zoom was not separately tested. Blocked-storage behaviour was inspected in source rather than forced in a browser. External LinkedIn availability and mail/phone applications were not launched. Performance scores and real-user network conditions were not measured.
