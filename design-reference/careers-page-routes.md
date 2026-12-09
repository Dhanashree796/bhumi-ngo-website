# Careers Page — Routes and Links

## Source Reference
- **URL:** https://www.bhumi.ngo/join/careers
- **Last analyzed:** 2026-12-07

---

## 1. Main Route

| Property | Value |
|----------|-------|
| Canonical URL | `https://www.bhumi.ngo/join/careers` |
| Relative path | `/join/careers` |
| Next.js App Router path | `app/join/careers/page.tsx` |
| Parent route | `/join` |
| Navigation entry | Navbar → "Careers" link; Footer → "Careers At Bhumi" link |

---

## 2. Child Routes

None. This is a leaf page with no child routes or sub-pages.

---

## 3. CTA Destinations

| CTA / Link | Label | Destination | Type |
|------------|-------|-------------|------|
| Check Our Openings Now | "Check Our Openings Now" | `https://bhumi.zohorecruit.in/jobs/Careers` | External (Zoho Recruit) |
| Check Our Internship Opportunities | "Check Our Internship Opportunities" | `./careers#internships` | Internal anchor |
| View Openings Now | "View Openings Now" | `https://bhumi.zohorecruit.in/jobs/Careers` | External (Zoho Recruit) |
| Bhumi Internships | "Bhumi Internships" | `https://creatorapp.zohopublic.in/bhumivolunteering/internship/report-perma/Approved_Request/2d4MTD838P7VHZXf8OWdY1rH1AasRMeS2ZxkD74N5yQrFvSKg2fU5pMqY5sJJArJ142HRQudt7PfktWJpHsyE6P2sSZ2BmK2Z2ep` | External (Zoho Creator) |
| Other Non-Profit Internships | "Other Non-Profit Internships" | `https://volunteers.org/internship/` | External |
| Get Notified For New Roles | "Get Notified For New Roles" | `https://creatorapp.zohopublic.in/bhumivolunteering/internship/form-perma/Interns_Recruitment/nH6RdB1sxPverAUY6y1ZwRhJMVqrfm1FCdbJVmajf1O4PQMSTdrBf1zr0a8YCH6VdW8DyafxtZvpvzrDmnraBBfZp0hTCeGGbxk8` | External (Zoho Creator form) |
| Email (Internships contact) | `[email protected]` | `/cdn-cgi/l/email-protection` (Cloudflare obfuscated) | Mailto (obfuscated) |
| Phone | `+91-87544-13255` | `tel:+918754413255` | tel: |

---

## 4. External Links

| Label | URL | Context |
|-------|-----|---------|
| Check Our Openings Now | `https://bhumi.zohorecruit.in/jobs/Careers` | Job openings portal (Zoho Recruit) |
| View Openings Now | `https://bhumi.zohorecruit.in/jobs/Careers` | Job openings portal (Zoho Recruit) |
| Bhumi Internships | `https://creatorapp.zohopublic.in/bhumivolunteering/internship/report-perma/Approved_Request/2d4MTD838P7VHZXf8OWdY1rH1AasRMeS2ZxkD74N5yQrFvSKg2fU5pMqY5sJJArJ142HRQudt7PfktWJpHsyE6P2sSZ2BmK2Z2ep` | Internship listings (Zoho Creator) |
| Other Non-Profit Internships | `https://volunteers.org/internship/` | External internship aggregator |
| Get Notified For New Roles | `https://creatorapp.zohopublic.in/bhumivolunteering/internship/form-perma/Interns_Recruitment/nH6RdB1sxPverAUY6y1ZwRhJMVqrfm1FCdbJVmajf1O4PQMSTdrBf1zr0a8YCH6VdW8DyafxtZvpvzrDmnraBBfZp0hTCeGGbxk8` | Internship notification form (Zoho Creator) |
| LinkedIn | `https://in.linkedin.com/company/bhumiorg` | Footer social |
| Instagram | `https://www.instagram.com/bhumiorg/?hl=en` | Footer social |
| Facebook | `https://www.facebook.com/Bhumi.Org/` | Footer social |
| Google Maps | `https://www.google.com/maps/search/?api=1&query=Bhumi+3%2F2+Karpaga+Vinayagar+Koil+Street+Alandur+Chennai+600016` | Footer address |
| Sign-up | `https://go.bhumi.ngo/Website-newsletter-sub` | Footer / Navbar newsletter |

---

## 5. Internal Links (Navbar + Footer)

| Label | Route | Location |
|-------|-------|----------|
| About us | `/about` | Navbar, Footer |
| Volunteer | `/volunteer` | Navbar, Footer |
| Clubs | `/clubs` | Navbar, Footer |
| WSTP | `/programmes/wstp` | Navbar, Footer |
| Partner | `/partner/csr` | Navbar, Footer |
| Careers | `/join/careers` | Navbar, Footer (current page) |
| Blogs | `/blog` | Navbar, Footer |
| Contact Us | `/contact` | Navbar, Footer |
| DONATE NOW | `/donate` | Navbar, Footer |
| Sign-up | `https://go.bhumi.ngo/Website-newsletter-sub` | Navbar, Footer (external) |
| Home | `/` | Footer |
| Careers At Bhumi | `/join/careers` | Footer |
| Volunteer With Us | `/volunteer` | Footer |
| Corporates & Partnerships | `/partner/csr` | Footer |
| Terms of Service | `/about/terms-of-service#hero` | Footer |
| Privacy Policy | `/about/privacy-policy#hero` | Footer |
| Legal | `/about/legal#hero` | Footer |
| Frequently Asked Questions | `/about/faq#hero` | Footer |
| Bhumi Care | `/about/bhumi-care` | Footer |

---

## 6. Route Summary for Implementation

```
app/join/careers/page.tsx
  └── Navbar (existing component)
  └── Main content (text-only marketing + external links)
       ├── Section 1: Hero — Openings & Culture
       │   ├── Kicker: A Certified Great Place to Work.
       │   ├── H1: Change Today… Change Tomorrow.
       │   ├── P: Working with Bhumi description
       │   ├── CTA: Check Our Openings Now → Zoho Recruit (external)
       │   └── CTA: Check Our Internship Opportunities → #internships anchor
       ├── Section 2: Champion the Mission
       │   ├── H2: Champion the mission
       │   ├── P: Flexible Work
       │   ├── P: Collaboration and Teamwork
       │   ├── P: Employee Well-being
       │   ├── P: Diversity statement
       │   └── CTA: View Openings Now → Zoho Recruit (external)
       ├── Section 3: Internships at Bhumi (id="internships")
       │   ├── H2: INTERNSHIPS AT BHUMI
       │   ├── H3: Bhumi Internship
       │   ├── P: To New Perspectives
       │   ├── P: Internship description paragraphs ×6
       │   ├── Link: Bhumi Internships → Zoho Creator (external)
       │   ├── Link: Other Non-Profit Internships → volunteers.org (external)
       │   ├── Link: Get Notified For New Roles → Zoho Creator form (external)
       │   ├── P: Unpaid internships note
       │   └── P: Contact us at [email protected]
       └── Contact: Email + Phone (within Section 3)
  └── Footer (existing component)
```

**No new routes needed.** This page reuses existing Navbar and Footer components.

**Implementation approach:** Create a single `page.tsx` under `app/join/careers/` with all content as typographic JSX (headings, paragraphs, links). No images, no animations, no forms (all external). All job applications route to external Zoho Recruit / Zoho Creator URLs.
