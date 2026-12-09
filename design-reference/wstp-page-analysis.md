# WSTP Page Analysis

## Source Reference
- **URL:** https://www.bhumi.ngo/programmes/wstp
- **Page title:** Whole School Transformation Programme | Bhumi
- **Meta description:** Bhumi's Whole School Transformation programme partners with government schools in India to improve learning, school leadership and life skills so every child can go further.
- **Canonical:** https://www.bhumi.ngo/programmes/wstp
- **Framer version:** 373424d
- **Published:** Nov 30, 2026, 12:12 PM UTC
- **Navigation path:** WSTP → /programmes/wstp

## Overall Design and Page Structure

The WSTP (Whole School Transformation Programme) page is a long-form, section-driven program page. It follows a clear narrative arc:

1. **Hero** — introduces WSTP with headline and subhead
2. **Intro + CTA** — descriptive paragraph with "Partner with us" button
3. **One connected approach** — "Four ways to create lasting change" with 4 program cards
4. **Program deep-dives** — four dedicated sections (Bhumi Fellowship, STEM Programme, Ignite+, Bring Smiles Scholarship)
5. **Stories of Change** — testimonials from students, educators, Fellows, scholars
6. **Final CTA** — "Be part of the change" with Partner/Donate buttons
7. **Footer** — shared chrome

The layout uses a single-column vertical flow with centered, constrained content containers. No multi-column grids except within the 4-program overview row. Heavy use of whitespace, large typography, and section-based background alternation.

## Colors, Fonts and Typography

### Colors Observed (from inline styles)
| Color | Hex | RGB | Usage |
|-------|-----|-----|-------|
| Near black | #0d0901 | rgb(13, 9, 1) | Headings, body text |
| Dark gray | #4f4d4b | rgb(79, 77, 75) | Muted text |
| Cream bg | #f7f6f0 | rgb(247, 246, 240) | Section backgrounds |
| White | #fff | rgb(255, 255, 255) | Cards, surfaces |
| Primary orange | #f4ac3b | rgb(244, 172, 59) | Accents |
| Green | #43b55a | rgb(67, 181, 90) | Program accents / success |
| Light purple | #d7b0ff | rgb(215, 176, 255) | Accent |
| Light blue | #5ed7ff | rgb(94, 215, 255) | Accent |
| Light green | #78eb78 | rgb(120, 235, 120) | Accent |
| Yellow | #f9d81d | rgb(249, 216, 29) | Accent |
| Red | #e11c21 | rgb(225, 28, 33) | Accent / alert |
| Orange-red | #f39c12 | rgb(243, 156, 18) | Accent |
| Blue | #3276ba | rgb(50, 118, 186) | Accent |
| Coral | #f45a3e | rgb(244, 90, 62) | Accent |

### Fonts
| Font | Usage |
|------|-------|
| Bricolage Grotesque (700, condensed/stretch 100%) | Headings |
| Geist (300-900) | Body/UI text |
| Onest (400, 500) | Secondary UI |
| Urbanist (500, 700) | Secondary headings |
| Instrument Serif (italic, 400) | Pull quotes / emphasis |
| IBM Plex Sans (italic, 700) | Specialized UI |
| Inter / Inter Variable / Inter Display | Fallback body |
| Montserrat, Clash Grotesk, Satoshi, Irish Grover | Decorative / special |

### Typography Scale (observed)
- Hero heading: very large, bold, tracking-tight
- Section kickers: small, uppercase, tracked
- Section headings: text-5xl to text-7xl, font-heading
- Body text: text-lg to text-xl, leading-relaxed, text-black/80

## Navigation Details

### WSTP Page Navbar (shared chrome)
| Link | Destination |
|------|-------------|
| About us | ../about |
| Volunteer | ../join/volunteer |
| Clubs | ../join/clubs |
| WSTP | ./wstp (current page) |
| Partner | ../partner/csr |
| Careers | ../join/careers |
| Blogs | ../blog |
| Contact Us | ../contact |
| DONATE NOW | ../donate |
| Sign-up | https://go.bhumi.ngo/Website-newsletter-sub |

### Footer (shared chrome)
| Section | Links |
|---------|-------|
| Navigation | About us, Careers At Bhumi, Volunteer With Us, Corporates & Partnerships, Terms of Service, Privacy Policy, Legal, FAQ, Bhumi Care |
| Social Connect | LinkedIn, Instagram, Facebook |
| Contact | Phone (+91 87544-13255), Email (protected), Address (Alandur, Chennai) |

## Interactive Behavior

### Animations
- Framer appear animations (`data-framer-appear-animation="no-preference"`)
- Framer Motion library loaded (`motion.DsabNl6a.mjs`)
- Section entry animations (opacity + translateY on scroll)
- Staggered animations for program cards

### Hover Effects
- CTA buttons: hover state transitions (color/background)
- Program cards: likely hover lift/scale (Framer standard)

### Scrolling Behavior
- Vertical single-column scroll
- Section-based reveal animations on scroll entry
- No horizontal scrolling, no carousels observed

### Responsive Breakpoints
| Breakpoint | Condition | Layout |
|------------|-----------|--------|
| Desktop | (min-width: 1200px) | Full width, multi-column where applicable |
| Tablet | (min-width: 770px) and (max-width: 1199.98px) | Stacked, reduced columns |
| Mobile | (max-width: 769.98px) | Single column, full-width cards |
| Small mobile | (max-width: 767.98px) | Tightened spacing |

## External Links

| Link | Destination |
|------|-------------|
| Become a Bhumi Fellow | https://fellowship.bhumi.ngo/ |
| Support a scholar | https://bringsmiles.bhumi.ngo/ |
| Sign-up (newsletter) | https://go.bhumi.ngo/Website-newsletter-sub |
| LinkedIn | https://in.linkedin.com/company/bhumiorg |
| Instagram | https://www.instagram.com/bhumiorg/?hl=en |
| Facebook | https://www.facebook.com/Bhumi.Org/ |
| Phone | tel:+918754413255 |
| Google Maps | https://www.google.com/maps/search/?api=1&query=Bhumi+3%2F2+Karpaga+Vinayagar+Koil+Street+Alandur+Chennai+600016 |

## Internal Page Links (relative)

| Link | Destination |
|------|-------------|
| Home | ../ |
| About us | ../about |
| Volunteer | ../join/volunteer |
| Clubs | ../join/clubs |
| WSTP | ./wstp |
| Partner | ../partner/csr |
| Careers | ../join/careers |
| Blogs | ../blog |
| Contact Us | ../contact |
| DONATE NOW | ../donate |
| Partner with us (hero CTA) | ../contact |
| Partner to transform a school (Ignite+ CTA) | ../contact |
| Partner with us (final CTA) | ../partner/csr |
| Donate (final CTA) | ../donate |
