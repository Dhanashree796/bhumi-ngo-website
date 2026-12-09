# Website Analysis — bhumi.ngo

> High-fidelity frontend recreation reference. Source: live inspection of https://www.bhumi.ngo/ via markdown conversion. Exact pixel values, colors, fonts, and spacing require live browser DevTools inspection and are marked TBD.

## Inspection scope
- Homepage: https://www.bhumi.ngo/
- About Us: https://www.bhumi.ngo/about
- Volunteer: https://www.bhumi.ngo/volunteer
- Partner (CSR): https://www.bhumi.ngo/partner/csr
- Careers: https://www.bhumi.ngo/careers
- Contact Us: https://www.bhumi.ngo/contact
- Bhumi Care: https://www.bhumi.ngo/about/bhumi-care

## Overall design system (observed)
- **Organization type:** Youth volunteering NGO (India), education & social impact focus.
- **Brand voice:** Bold, headline-driven, all-caps section kickers, sentence-case body, strong mission orientation.
- **Navigation:** Persistent top navbar across all pages; identical link set on homepage + interior pages (relative paths resolve to root or /join, /partner, /about).
- **CTA pattern:** "DONATE NOW" is the primary nav CTA (uppercase, distinct). Page-level CTAs use outlined/filled buttons and text links ("Begin a Conversation", "Sign Up to Volunteer", "Check Our Openings Now").
- **Footer:** Consistent across all pages — social links (LinkedIn, Instagram, Facebook), phone (+91 87544-13255), Cloudflare-protected email, Chennai office address.
- **Images:** Not capturable via markdown conversion. Image inventory documented separately (see design-reference/image-inventory.md) based on alt text and section context.
- **Layout:** Single-column stacked sections on all pages; interior pages use centered max-width content with kicker + H1 + body rhythm. Homepage uses full-width hero + sectioned content blocks.

## Cross-page consistency
- Every page shares the same navigation link order and footer contact block.
- All pages use a kicker (small uppercase label) above H1, then body copy.
- All pages end with the same footer navigation + social + contact block.
- Route differences: homepage links use `./about`, interior pages use `../about` (relative to /join, /partner, /about subfolders).

## Limitations
- webfetch returns markdown only; CSS (colors, font-family, font-size, line-height, border-radius, box-shadow, transitions, z-index) is stripped.
- Image URLs, dimensions, aspect ratios, and cropping are not exposed.
- Responsive breakpoints cannot be measured without a browser viewport.
- Values marked **TBD** must be verified with live DevTools before implementation.

## Related files
- design-reference/homepage-sections.md — per-section homepage breakdown
- design-reference/page-inventory.md — all navigation pages
- design-reference/design-system.md — colors, typography, spacing, components (TBD flags)
- design-reference/image-inventory.md — images per section
