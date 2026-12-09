# About Us Page Analysis — bhumi.ngo

> Complete structural analysis of https://www.bhumi.ngo/about
> Source: live markdown conversion. CSS, image URLs, exact pixel values, colors, font sizes, spacing, and responsive breakpoints are NOT exposed and are marked TBD.
>
> Reference files:
> - design-reference/about-page-sections.md — per-section structural breakdown
> - design-reference/about-page-images.md — image inventory per section
> - design-reference/page-inventory.md — pre-existing About Us inventory (leadership roster)

---

## Page Overview

| Attribute | Value |
|-----------|-------|
| URL | https://www.bhumi.ngo/about |
| Page title | About Bhumi |
| Meta description | Learn about Bhumi's mission, journey, leadership, and impact. Discover how Bhumi empowers communities through volunteering, education, and social initiatives across India. |
| Published | Nov 30, 2026 |
| Shared chrome | Same navbar and footer as homepage |

---

## Section Order (Top to Bottom)

1. **Navbar** (shared chrome — persistent across all pages)
2. **Hero** — "Change Today… Change Tomorrow." + founding story
3. **Our Mission** — mission statement
4. **Our Vision** — vision statement
5. **Bhumi Values** — "Together, we build lasting impact." + 3 values
6. **Our Leadership** — 8 leadership members with portraits, names, and roles
7. **Bhumi Care** — "Supporting the People Who Create Change" + "Know more" link
8. **Our Policies** — 4 policy links (Terms of Service, FAQs, Privacy Policy, Legal)
9. **Footer** (shared chrome — persistent across all pages)

---

## Section Details

### 1. Navbar

| Element | Detail | Status |
|---------|--------|--------|
| Links | About us, Volunteer, Clubs, WSTP, Partner, Careers, Blogs, Contact Us, DONATE NOW, Sign-up (external) | Verified |
| Secondary links | Careers At Bhumi, Volunteer With Us, Corporates & Partnerships, Terms of Service, Privacy Policy, Legal, FAQs, Bhumi Care | Verified |
| Social | LinkedIn, Instagram, Facebook | Verified |
| Contact | Phone (+91) 87544-13255, email, Chennai address | Verified |
| Sticky behavior | TBD | Not measurable from markdown |
| Logo position | Left-aligned | Assumed from homepage |
| Height | TBD | Not measurable |

---

### 2. Hero

| Element | Detail | Status |
|---------|--------|--------|
| Kicker | "ABOUT US" | Verified |
| Heading line 1 | "Change Today…" | Verified |
| Heading line 2 | "Change Tomorrow." | Verified |
| Body | "Bhumi was founded on August 15, 2006 by a group of friends, who believed that every underprivileged child deserves quality education. Since then, Bhumi has transformed this conviction into a volunteering opportunity for India's youth, launching a snowball effect of nurturing talent on the path to an educated, poverty-free India." | Verified |
| Background | TBD | Not measurable |
| Image | TBD (hero photo not exposed) | Not measurable |
| Height | TBD | Not measurable |
| Text alignment | Likely centered | Assumed from visual pattern |

---

### 3. Our Mission

| Element | Detail | Status |
|---------|--------|--------|
| Label | "OUR MISSION" | Verified |
| Statement | "To drive social change by fostering an environment where young adults and children learn, lead, and thrive." | Verified |
| Layout | Single centered block | Assumed |
| Background | TBD | Not measurable |

---

### 4. Our Vision

| Element | Detail | Status |
|---------|--------|--------|
| Label | "OUR VISION" | Verified |
| Statement | "To help build a more influential, equal, and socially conscious society." | Verified |
| Layout | Single centered block | Assumed |
| Background | TBD | Not measurable |

---

### 5. Bhumi Values

| Element | Detail | Status |
|---------|--------|--------|
| Heading | "Together, we build lasting impact." | Verified |
| Intro | "At Bhumi, we strive for meaningful change. Through volunteering, we aim to build a society that empowers every individual to reshape the conversation with their voices and stories." | Verified |
| Sub-context | "Among grassroots NGOs in India, Bhumi has a strong reputation for success. We are a leading NGO in India focusing:" | Verified |
| Values (3) | Ownership, Collaboration, Nurturing Care | Verified |
| Graphics | TBD (value icons/graphics) | Not measurable |
| Layout | Likely 3-column card grid | Assumed |

---

### 6. Our Leadership

| Element | Detail | Status |
|---------|--------|--------|
| Heading | "Our leadership" | Verified |
| Members (8) | See leadership roster below | Verified |
| Layout | Likely grid of portrait cards | Assumed |
| Portrait images | TBD (8 portraits) | Not measurable |

**Leadership roster:**

| # | Name | Role |
|---|------|------|
| 1 | Ayyanar Elumalai | Co-Founder & Board Member |
| 2 | Bhargav Chandrababu | Advisory Board Member |
| 3 | Dr Prahalathan K | Co-founder |
| 4 | Ganapathy Krishnan H | Board Member |
| 5 | Lokesh Rekapalli | Advisory Board Member |
| 6 | Neha Shrivastava | Director, Corporate Volunteering |
| 7 | Vaishnavi Srinivasan | Executive Director, Bhumi |
| 8 | Vivek Agrawal | Director, HR & Operations |

---

### 7. Bhumi Care

| Element | Detail | Status |
|---------|--------|--------|
| Heading | "Supporting the People Who Create Change" | Verified |
| Body | "At Bhumi, we believe that meaningful impact begins with the well-being of the people who make it possible. Bhumi Care is our commitment to nurturing the physical, emotional, and professional well-being of employees, volunteers, and children." | Verified |
| CTA | "Know more" → ./about/bhumi-care | Verified |
| Layout | Centered text block | Assumed |
| Background | TBD | Not measurable |

---

### 8. Our Policies

| Element | Detail | Status |
|---------|--------|--------|
| Heading | "Our Policies" | Verified |
| Policy 1 | Terms of Service → ./about/terms-of-service#hero | Verified |
| Policy 2 | Frequently Asked Questions (FAQs) → ./about/faq#hero | Verified |
| Policy 3 | Privacy Policy → ./about/privacy-policy#hero | Verified |
| Policy 4 | Legal → ./about/legal#hero | Verified |
| Layout | Numbered list | Verified |

---

### 9. Footer

| Element | Detail | Status |
|---------|--------|--------|
| Logo | Bhumi logo | Verified |
| Newsletter | "Sign-up to our newsletter and never miss an update." + Sign-up button | Verified |
| Navigation | Home, About, Volunteer, CSR | Verified |
| Other Links | Careers At Bhumi, Volunteer With Us, Corporates & Partnerships, Terms of Service, Privacy Policy, Legal, FAQs, Bhumi Care | Verified |
| Social Connect | LinkedIn, Instagram, Facebook | Verified |
| Contact us | Phone, email, Chennai address | Verified |

---

## Design System Notes (TBD)

The following require live browser DevTools inspection:

- Container max-width per section
- Section vertical padding
- Font family, sizes, weights, line heights for kicker/H1/body
- Colors (background, text, accent, borders)
- Border radius, shadows on cards
- Image aspect ratios, cropping, object-fit
- Hover states, transition durations
- Breakpoints (desktop/tablet/mobile)
- Scroll/reveal animations

---

## Related Files

- `design-reference/about-page-sections.md` — per-section structural breakdown
- `design-reference/about-page-images.md` — image inventory per section
- `design-reference/page-inventory.md` — pre-existing About Us inventory
- `design-reference/design-system.md` — global design tokens (draft)
