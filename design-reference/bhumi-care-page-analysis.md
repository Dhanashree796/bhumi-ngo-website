# Bhumi Care Page Analysis — General Overview

## Source Reference
- **Live URL:** https://www.bhumi.ngo/about/bhumi-care
- **Navigation path:** Footer → About us section → "Bhumi Care" link (`./bhumi-care`)
- **Page type:** Policy / Ethics / Governance page (text-heavy, no hero image or marketing sections)
- **Last analyzed:** 2026-12-07

---

## 1. Exact URL and Navigation Path

- **Canonical URL:** `https://www.bhumi.ngo/about/bhumi-care`
- **Relative path:** `/about/bhumi-care`
- **Parent section:** About us
- **Navigation entry point:** Footer link labeled "Bhumi Care" under the About section
- **Breadcrumb context:** The page is nested under `/about/` alongside terms-of-service, privacy-policy, legal, faq, and bhumi-care

---

## 2. Colors

| Element | Color | Usage |
|---------|-------|-------|
| Background | `#ffffff` (white) | Page background |
| Primary text | `#000000` (black) | Headings, body text |
| Secondary text | `rgba(0,0,0,0.8)` | Descriptions, sub-text |
| Primary brand | `#75ac39` (green) | Not visibly used on this page |
| Primary hover | `#5d8c2e` (dark green) | Not visibly used on this page |
| Accent | `#f4ac3b` (orange) | Not visibly used on this page |
| Cream | `#f7f6f0` | Not visibly used on this page |

This page is predominantly black text on white — no brand color accents observed.

---

## 3. Typography

| Element | Font Family | Weight | Size |
|---------|-------------|--------|------|
| Page title (h1) | Bricolage Grotesque / Inter Display | bold | text-6xl (~4rem) |
| Subtitle (italic emphasis) | Inter Display | italic | text-xl |
| Section headings | Bricolage Grotesque / Inter Display | bold/semibold | text-2xl to text-4xl |
| Body text | Inter | regular | text-lg (~1.125rem) |
| List items | Inter | regular | text-lg |
| Links | Inter | medium | text-lg |
| Email / phone links | Inter | regular | text-lg |

---

## 4. Layout

- **Container pattern:** max-width constrained, centered content
- **Section spacing:** Generous whitespace between sections
- **Structure:** Single-column, linear flow (no sidebars, no multi-column grids)
- **Responsive:** Single column on all breakpoints (text reflows naturally)
- **No hero section, no image carousel, no statistics grid, no card layouts**
- **Content is policy/document style** — headings, paragraphs, numbered lists, bold emphasis

---

## 5. Interactions

| Element | Interaction | Destination |
|---------|-------------|-------------|
| "Report an Issue" button/link | External link (new tab implied) | Google Forms: `https://docs.google.com/forms/d/e/1FAIpQLSfp52A4U_X23EowTJSP1cQUbWyDyc2NV4QBKNuneyrlMMQZWw/viewform?embedded=true` |
| Email link (`[email protected]`) | Mailto / obfuscated | `/cdn-cgi/l/email-protection` (Cloudflare email obfuscation) |
| Phone link (`+91-87544-13255`) | tel: | `tel:+918754413255` |
| Footer nav links | Internal anchor | Various `/about/...`, `/join/...`, `/partner/csr`, etc. |
| Social links (LinkedIn, Instagram, Facebook) | External (new tab) | Respective social profiles |

---

## 6. Content Summary

The page covers three main policy areas:

1. **Ethics & POSH Committee** — reporting harassment (physical/mental/emotional/sexual) for Bhumians (volunteers and employees); confidentiality guaranteed
2. **Child Protection Policy (CPP)** — comprehensive child safety policy with guiding principles, definitions, code of conduct, implementation, monitoring, CPC constitution, reporting mechanism, inquiry process, consequences, restorative justice
3. **Contact information** — email, phone, address (Chennai)

---

## 7. Technical Notes for Implementation

- Reuse existing Next.js App Router page structure
- Reuse existing `Navbar` and `Footer` components
- No new packages needed
- No images on this page (text-only policy document)
- No animations, carousels, or hover effects
- Content is primarily typographic with numbered lists and bold emphasis
- Email links use Cloudflare obfuscation (`/cdn-cgi/l/email-protection`)
- Google Forms link for issue reporting (external)
