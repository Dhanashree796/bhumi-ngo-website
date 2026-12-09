# Bhumi Care Page — Routes and Links

## Source Reference
- **URL:** https://www.bhumi.ngo/about/bhumi-care
- **Last analyzed:** 2026-12-07

---

## 1. Main Route

| Property | Value |
|----------|-------|
| Canonical URL | `https://www.bhumi.ngo/about/bhumi-care` |
| Relative path | `/about/bhumi-care` |
| Next.js App Router path | `app/about/bhumi-care/page.tsx` |
| Parent route | `/about` |
| Navigation entry | Footer → About section → "Bhumi Care" link |

---

## 2. Child Routes

None. This is a leaf page with no child routes or sub-pages.

---

## 3. CTA Destinations

| CTA / Link | Label | Destination | Type |
|------------|-------|-------------|------|
| Report an Issue | "Report an Issue" | `https://docs.google.com/forms/d/e/1FAIpQLSfp52A4U_X23EowTJSP1cQUbWyDyc2NV4QBKNuneyrlMMQZWw/viewform?embedded=true` | External (Google Forms) |
| Email (Ethics/POSH) | `[email protected]` | `/cdn-cgi/l/email-protection` (Cloudflare obfuscated) | Mailto (obfuscated) |
| Email (CPP) | `[email protected]` | `/cdn-cgi/l/email-protection` (Cloudflare obfuscated) | Mailto (obfuscated) |
| Phone | `+91-87544-13255` | `tel:+918754413255` | tel: |
| Contact for violations | Email + Phone | Same as above | Mailto / tel: |

---

## 4. External Links

| Label | URL | Context |
|-------|-----|---------|
| Report an Issue | `https://docs.google.com/forms/d/e/1FAIpQLSfp52A4U_X23EowTJSP1cQUbWyDyc2NV4QBKNuneyrlMMQZWw/viewform?embedded=true` | Ethics/POSH issue reporting form |
| LinkedIn | `https://in.linkedin.com/company/bhumiorg` | Footer social |
| Instagram | `https://www.instagram.com/bhumiorg/?hl=en` | Footer social |
| Facebook | `https://www.facebook.com/Bhumi.Org/` | Footer social |
| Google Maps | `https://www.google.com/maps/search/?api=1&query=Bhumi+3%2F2+Karpaga+Vinayagar+Koil+Street+Alandur+Chennai+600016` | Footer address |

---

## 5. Internal Links (Navbar + Footer)

| Label | Route | Location |
|-------|-------|----------|
| About us | `/about` | Navbar, Footer |
| Volunteer | `/join/volunteer` | Navbar, Footer |
| Clubs | `/join/clubs` | Navbar, Footer |
| WSTP | `/programmes/wstp` | Navbar, Footer |
| Partner | `/partner/csr` | Navbar, Footer |
| Careers | `/join/careers` | Navbar, Footer |
| Blogs | `/blog` | Navbar, Footer |
| Contact Us | `/contact` | Navbar, Footer |
| DONATE NOW | `/donate` | Navbar, Footer |
| Sign-up | `https://go.bhumi.ngo/Website-newsletter-sub` | Navbar, Footer (external) |
| Home | `/` | Footer |
| Careers At Bhumi | `/join/careers` | Footer |
| Volunteer With Us | `/join/volunteer` | Footer |
| Corporates & Partnerships | `/partner/csr` | Footer |
| Terms of Service | `/about/terms-of-service#hero` | Footer |
| Privacy Policy | `/about/privacy-policy#hero` | Footer |
| Legal | `/about/legal#hero` | Footer |
| Frequently Asked Questions | `/about/faq#hero` | Footer |
| Bhumi Care | `/about/bhumi-care` | Footer (current page) |

---

## 6. Route Summary for Implementation

```
app/about/bhumi-care/page.tsx
  └── Navbar (existing component)
  └── Main content (text-only policy document)
       ├── Section: Bhumi Care / Ethics Committee (H1)
       ├── Section: Ethics & POSH Reporting
       ├── Section: Code of Conduct for Bhumians / CPP Intro
       ├── Section: CPP Detailed Content (purpose, scope, principles, definitions)
       ├── Section: Child Protection Code of Conduct (prohibited + required)
       ├── Section: Child Protection Officer (Ms. Vaishnavi Srinivasan)
       ├── Section: CPP Implementation (recruitment, interactions, environment, transportation, tech, capacity building, protective measures, monitoring)
       ├── Section: Child Protection Committee (CPC) (role, constitution, CPO responsibilities)
       ├── Section: Reporting Mechanism (who can report, first steps, inquiry, classification, consequences)
       ├── Section: Restorative Justice (5 Rs)
       ├── Section: Adherence Responsibilities (stakeholders)
       └── Contact: Email + Phone
  └── Footer (existing component)
```

**No new routes needed.** This page reuses existing Navbar and Footer components.

**Implementation approach:** Create a single `page.tsx` under `app/about/bhumi-care/` with all content as typographic JSX (headings, paragraphs, numbered lists, bold emphasis). No images, no animations, no forms (external Google Forms link only).
