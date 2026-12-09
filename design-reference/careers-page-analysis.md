# Careers Page Analysis — General Overview

## Source Reference
- **Live URL:** https://www.bhumi.ngo/join/careers
- **Navigation path:** Navbar/Footer → "Careers" link (`./join/careers` from homepage)
- **Page type:** Careers / Jobs / Internships page (marketing + external application links)
- **Last analyzed:** 2026-12-07

---

## 1. Exact URL and Navigation Path

- **Canonical URL:** `https://www.bhumi.ngo/join/careers`
- **Relative path:** `/join/careers`
- **Navigation entry points:**
  - Navbar link: "Careers" → `./join/careers`
  - Footer link: "Careers At Bhumi" → `./join/careers`
  - Homepage nav: "Careers" → `./join/careers`
- **In-page anchor links:**
  - "Check Our Internship Opportunities" → `./careers#internships`
- **Note:** The Careers page's own navigation renders `./careers` as a relative link; the canonical path confirmed via direct fetch is `/join/careers`.

---

## 2. Colors

| Element | Color | Usage |
|---------|-------|-------|
| Background | `#ffffff` (white) | Page background |
| Primary text | `#000000` (black) | Headings, body text |
| Secondary text | `rgba(0,0,0,0.8)` | Descriptions, sub-text |
| Primary brand | `#75ac39` (green) | CTA buttons, accents |
| Primary hover | `#5d8c2e` (dark green) | CTA button hover |
| Accent | `#f4ac3b` (orange) | Not visibly used on this page |
| Cream | `#f7f6f0` | Not visibly used on this page |

---

## 3. Typography

| Element | Font Family | Weight | Size |
|---------|-------------|--------|------|
| Page title / Hero heading | Bricolage Grotesque / Inter Display | bold | text-6xl to text-7xl |
| Kicker / badge | Inter Display | bold/uppercase | text-xs to text-sm |
| Section headings | Bricolage Grotesque / Inter Display | bold/semibold | text-4xl to text-5xl |
| Body text | Inter | regular | text-lg (~1.125rem) |
| List items | Inter | regular | text-lg |
| Links / CTAs | Inter | medium | text-lg |
| Email / phone links | Inter | regular | text-lg |

---

## 4. Layout

- **Container pattern:** max-width constrained, centered content
- **Section spacing:** Generous whitespace between sections
- **Structure:** Single-column, linear flow
- **Responsive:** Single column on mobile, text reflows naturally
- **No job listing grid, no role cards, no application form embedded** — all external links to Zoho Recruit / Zoho Creator
- **Content is marketing + link-heavy** — headings, paragraphs, bullet points, external CTA buttons

---

## 5. Interactions

| Element | Interaction | Destination |
|---------|-------------|-------------|
| "Check Our Openings Now" button | External link | `https://bhumi.zohorecruit.in/jobs/Careers` |
| "Check Our Internship Opportunities" link | Internal anchor | `./careers#internships` |
| "View Openings Now" link | External link | `https://bhumi.zohorecruit.in/jobs/Careers` |
| "Bhumi Internships" link | External link | `https://creatorapp.zohopublic.in/bhumivolunteering/internship/report-perma/Approved_Request/2d4MTD838P7VHZXf8OWdY1rH1AasRMeS2ZxkD74N5yQrFvSKg2fU5pMqY5sJJArJ142HRQudt7PfktWJpHsyE6P2sSZ2BmK2Z2ep` |
| "Other Non-Profit Internships" link | External link | `https://volunteers.org/internship/` |
| "Get Notified For New Roles" link | External link (Zoho form) | `https://creatorapp.zohopublic.in/bhumivolunteering/internship/form-perma/Interns_Recruitment/nH6RdB1sxPverAUY6y1ZwRhJMVqrfm1FCdbJVmajf1O4PQMSTdrBf1zr0a8YCH6VdW8DyafxtZvpvzrDmnraBBfZp0hTCeGGbxk8` |
| Email link (`[email protected]`) | Mailto / obfuscated | `/cdn-cgi/l/email-protection` |
| Phone link (`+91-87544-13255`) | tel: | `tel:+918754413255` |
| Footer nav links | Internal anchor | Various `/about/...`, `/join/...`, `/partner/csr`, etc. |
| Social links | External (new tab) | LinkedIn, Instagram, Facebook |

---

## 6. Content Summary

The page covers three main areas:

1. **Hero / Openings** — "A Certified Great Place to Work." kicker, "Change Today… Change Tomorrow." heading, description paragraph, two CTAs (openings + internships)
2. **Champion the mission** — Workplace culture: Flexible Work, Collaboration and Teamwork, Employee Well-being + Diversity statement
3. **INTERNSHIPS AT BHUMI** — Internship description, note about unpaid internships, college partnerships, contact email

---

## 7. Technical Notes for Implementation

- Reuse existing Next.js App Router page structure
- Reuse existing `Navbar` and `Footer` components
- No new packages needed
- No images on this page (text-only)
- No animations, carousels, or hover effects
- All job applications route to external Zoho Recruit / Zoho Creator
- No embedded application form
- Email links use Cloudflare obfuscation (`/cdn-cgi/l/email-protection`)
