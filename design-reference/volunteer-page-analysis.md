# Volunteer Page Analysis — bhumi.ngo

> Complete structural analysis of https://www.bhumi.ngo/join/volunteer
> Source: live markdown conversion + Framer HTML inspection.
> CSS, image URLs, exact pixel values, colors, font sizes, spacing, and responsive breakpoints are partially TBD where not exposed by markdown conversion or truncated in HTML inspection.

---

## Page Overview

| Attribute | Value |
|-----------|-------|
| URL | https://www.bhumi.ngo/join/volunteer |
| Page title | Volunteer with Bhumi |
| Meta description | Become a Bhumi volunteer and join thousands of young changemakers creating impact through education, environment, community welfare, and social initiatives across India. |
| Published | Nov 30, 2026, 12:12 PM UTC |
| Shared chrome | Same navbar and footer as homepage / About Us |
| Platform | Framer (v373424d) |
| Primary CTA mechanism | Embedded JotForm iframe (Volunteer Registration v7) |

---

## Section Order (Top to Bottom)

1. **Navbar** (shared chrome — persistent across all pages)
2. **Hero** — "Be Part of Something Bigger" + intro text + "Sign Up to Volunteer" CTA
3. **Why Volunteer With Us** — "More than a good deed." + body text + quote from Dhaksha Aniesh + "Start Your Journey" CTA
4. **Why Choose Us?** — 5 numbered reasons (01–05)
5. **Volunteer Journey / Application Process** — 4 steps (Apply → Get matched → Attend Orientation → Start Volunteering) + "Sign Up to Volunteer" CTA
6. **Volunteer Stories & Testimonials** — 6 testimonials with portraits
7. **Final CTA** — "Your city needs you. Join the nearest club."
8. **Footer** (shared chrome — persistent across all pages)

---

## Key Content Verified

### Hero
| Element | Value | Status |
|---------|-------|--------|
| Heading line 1 | "Be Part of" | Verified |
| Heading line 2 | "Something Bigger" | Verified |
| Body | "Showing up for children, communities, and causes that can't afford to be ignored, across India, for nearly two decades. Bhumi Clubs is where youth like you choose to become extraordinary changemakers." | Verified |
| CTA | "Sign Up to Volunteer" → ./volunteer#transformative-1 | Verified |

### Why Volunteer With Us
| Element | Value | Status |
|---------|-------|--------|
| Section header | "WHY VOLUNTEER WITH US" | Verified |
| Heading | "More than a good deed." | Verified |
| Sub-heading | "Left Behind" | Verified |
| Body | "Volunteering with Bhumi isn't about ticking a box or padding a résumé. It's about doing something that genuinely moves the needle, for a child who needs a mentor, for a community that needs a voice, and honestly, for yourself. The science is clear: volunteering improves mental wellbeing, builds social connection, and creates a lasting sense of purpose." | Verified |
| Pull quote | "Opportunities don't wait. Sometimes, you just need to say yes and figure it out on the way." | Verified |
| Quote attribution | Dhaksha Aniesh, Volunteer, Bhumi | Verified |
| CTA | "Start Your Journey" → ./volunteer | Verified |

### Why Choose Us? (5 numbered reasons)
| # | Title | Description | Status |
|---|-------|-------------|--------|
| 01 | You create impact that outlasts you | The children you teach, the communities you organise, the projects you launch, they continue long after your time with us. Bhumi builds things that stick, not one-day feel-good moments. | Verified |
| 02 | Skills no classroom can teach you | Real leadership under pressure. Communication across difference. Organising people, budgets, and events from scratch. Volunteering builds the kind of character that comes from doing, not studying. | Verified |
| 03 | You find your people, tribe, and community | Bhumi attracts people who actually give a damn. The friendships, mentorships, and professional relationships built here tend to be some of the most meaningful of your life. No small thing. | Verified |
| 04 | You discover what truly drives you | Education, environment, animals, community welfare, volunteering across causes helps you figure out what you genuinely care about. Many Bhumi volunteers find their life's calling here. | Verified |
| 05 | You feel something real | The deep, quiet satisfaction of contributing to something bigger than yourself, consistently, alongside people who share your values. That feeling is rare. Bhumi gives it to you regularly. | Verified |

### Volunteer Journey / Application Process (4 steps)
| # | Step | Description | Status |
|---|------|-------------|--------|
| 1 | Apply | A short form. Your name, city, interests. Takes under three minutes, no CV required. | Verified |
| 2 | Get matched | We connect you with your nearest Bhumi Club and a cause that aligns with your time and interests. | Verified |
| 3 | Attend Orientation | Meet your club in person. Understand the mission. Ask everything. Leave knowing exactly what comes next. | Verified |
| 4 | Start Volunteering | Show up. Make a difference. Grow as a leader. The transformation happens faster than you expect. | Verified |

CTA: "Sign Up to Volunteer" → ./volunteer | Verified

### Volunteer Stories & Testimonials (6 verified)
| # | Name | Role | Quote | Status |
|---|------|------|-------|--------|
| 1 | Ragavi | Volunteer, Bhumi | "I believe education becomes truly powerful when children move beyond memorising answers and start asking questions. Seeing my students grow into confident learners who understand their own potential has been the most rewarding part of my journey." | Verified |
| 2 | Vishnu Soman | Volunteer, Bhumi | "Vishnu believes motivation comes not from obligation, but from genuine love for what one does. 'Volunteering never bored me, it kept me alive'" | Verified |
| 3 | Aleena Mary | Volunteer, Bhumi | "A child once asked me, 'Why can't I go to school like others?' and it changed my perspective forever. Since then, I've believed that every child deserves equitable access to education." | Verified |
| 4 | Priya | Volunteer, Bhumi | "What started as a simple volunteering opportunity soon became the highlight of my week. The smiles, excitement, and connection I built with the children reminded me that even small acts of consistency can create a lasting impact." | Verified |
| 5 | Somesh G | Volunteer, Bhumi | "Take that first step. The impact you create will eventually create a better you." | Verified |
| 6 | Ghavyaa Jaisri MS | Volunteer, Bhumi | "Volunteering with Bhumi gave me a sense of purpose and community during a challenging phase of my life. Seeing children learn, grow, and dream bigger has reinforced my belief that every child deserves access to quality education." | Verified |

### Final CTA
| Element | Value | Status |
|---------|-------|--------|
| Heading | "Your city needs you. Join the nearest club." | Verified |
| Body | "Thousands of volunteers across India started with one simple decision, to show up. You don't need to have everything figured out. You just need to begin. Sign up today, get matched to your nearest Bhumi Club, and start the journey that changes far more than you expect." | Verified |

---

## Design System Notes (from Framer HTML inspection)

### Fonts (from @font-face declarations)
| Font Family | Weights | Styles | Likely Usage |
|-------------|---------|--------|--------------|
| Bricolage Grotesque | 700 | normal | Headings / display |
| Geist | 300–900 | normal, italic | UI / body |
| Onest | 400–500 | normal | Body / secondary |
| Urbanist | 500, 700 | normal | Accent / display |
| Inter Variable / Inter | 400–900 | normal, italic | Fallback / body |
| Inter Display | 400–500 | normal | Display headings |
| Irish Grover | 400 | normal | Decorative |
| Instrument Serif | 400 | normal, italic | Editorial |
| Satoshi | 400–700 | normal | Accent |
| Clash Grotesk | 400–500 | normal | Accent |
| Montserrat | 700 | normal | Accent |

### Colors (from CSS custom properties)
| Token | Hex | Description |
|-------|-----|-------------|
| --token-d842839b | #ffffff | White (page bg, nav bg) |
| --token-9771a550 | #f7f6f0 | Light cream / off-white |
| --token-f2439bbb | #4f4d4b | Dark gray |
| --token-46d79457 | #0d0901 | Near black |
| --token-4617c006 | #f4ac3b | Gold / orange |
| --token-4d5dbaba | #43b55a | Green |
| --token-6c492744 | #e11c21 | Red |

### Responsive Breakpoints
| Breakpoint | Media Query | Device Tier |
|------------|-------------|-------------|
| Desktop | (min-width: 1200px) | Desktop |
| Tablet | (min-width: 768px) and (max-width: 1199.98px) | Tablet |
| Mobile | (max-width: 767.98px) | Mobile |

### Layout
- Primary layout system: Flexbox (no CSS Grid detected in readable HTML)
- Section container: full viewport height wrapper
- Slideshow gallery: horizontal row flex with 24px gap
- Image border radius: 12px (testimonial images)

### Animations
- Appear animations: spring transitions (damping=58, stiffness=400, mass=1)
- Fade-in/slide-up: opacity 0→1, y:24→0
- Delays: 0.2s–0.4s staggered
- Applied per breakpoint variant

### CTA / Links
| Element | Destination | Status |
|---------|-------------|--------|
| Header Logo | ../ (site root) | Verified |
| Hero CTA "Sign Up to Volunteer" | ./volunteer#transformative-1 | Verified |
| Why Volunteer CTA "Start Your Journey" | ./volunteer | Verified |
| Process CTA "Sign Up to Volunteer" | ./volunteer | Verified |
| JotForm Registration iframe | https://form.jotform.com/223522126387454 | Verified |

---

## Related Files

- `design-reference/volunteer-page-sections.md` — per-section structural breakdown
- `design-reference/volunteer-page-images.md` — image inventory per section
- `design-reference/page-inventory.md` — pre-existing navigation & footer inventory
- `design-reference/design-system.md` — global design tokens (draft)

---

## TBD — Requires Live DevTools Inspection

- Container max-width per section
- Section vertical padding
- Exact font sizes, weights, line heights per element
- Per-section background colors (white/cream alternation)
- Border radius, shadows on cards
- Image aspect ratios, cropping, object-fit per section
- Hover states, transition durations on buttons
- Exact breakpoint values for layout changes (not just visibility)
- Scroll/reveal animations per section
