# Blogs Page Analysis

## Source Reference
- **URL:** https://www.bhumi.ngo/blog
- **Page title:** Bhumi Blog - Volunteer Stories, Events & Impact Updates
- **Meta description:** Stories from the Bhumi community - volunteer journeys, event recaps and impact updates from India's largest youth volunteering movement, since 2010.
- **Navigation path:** Blogs → /blog
- **Published:** Nov 30, 2026, 12:12 PM UTC

## Page URL
**https://www.bhumi.ngo/blog**

## Brand Colors and Typography

### Colors Observed
| Usage | Description |
|-------|-------------|
| Headings | Text black (#000 / near black) |
| Body text | text-black/80 |
| Primary brand color | Green (#75ac39) — used for PrimaryButton backgrounds |
| Primary button hover | #5d8c2e |
| Accent | Orange (#f4ac3b / #f39c12) — secondary accents |
| Section backgrounds | Alternating white (#ffffff) and cream (#f7f6f0) |
| Borders | border-black/10 |

### Typography
| Usage | Font / Size |
|-------|-------------|
| Headings | Bricolage Grotesque (font-heading), text-5xl to text-7xl, font-semibold, tracking-tight |
| Kicker | Uppercase, text-xs, font-semibold, tracking-[0.15em], text-primary |
| Body text | Inter / Geist, text-lg to text-xl, leading-relaxed, text-black/80 |
| Navigation | text-sm, font-medium |

## Layout and Navigation

### Navbar Links (from /blog page)
| Link | Destination |
|------|-------------|
| About us | ../about |
| Volunteer | ../join/volunteer |
| Clubs | ../join/clubs |
| WSTP | ../programmes/wstp |
| Partner | ./partner/csr |
| Careers | ../join/careers |
| Blogs | ./blog (current page) |
| Contact Us | ../contact |
| DONATE NOW | ../donate |
| Sign-up | https://go.bhumi.ngo/Website-newsletter-sub |

### Footer Links (from /blog page)
| Section | Links |
|---------|-------|
| Home | ../ |
| Careers At Bhumi | ../join/careers |
| Volunteer With Us | ../join/volunteer |
| Corporates & Partnerships | ./partner/csr |
| Terms of Service | ../about/terms-of-service#hero |
| Privacy Policy | ../about/privacy-policy#hero |
| Legal | ../about/legal#hero |
| Frequently Asked Questions | ../about/faq#hero |
| Bhumi Care | ../about/bhumi-care |
| LinkedIn | https://in.linkedin.com/company/bhumiorg |
| Instagram | https://www.instagram.com/bhumiorg/?hl=en |
| Facebook | https://www.facebook.com/Bhumi.Org/ |
| Phone | tel:+918754413255 |
| Email | /cdn-cgi/l/email-protection#... |
| Address | Google Maps link (Chennai) |

## Page Sections (in order)

1. **Navbar** (top) — shared navigation component
2. **Hero / Page Header** — page title, meta description, OG image
3. **Blog Listing** — grid of blog cards with title, excerpt, date, author, category tags, thumbnail image
4. **Footer** (bottom) — shared footer component

## Interactive Elements

### Buttons and CTAs
| Label | Destination | Type | Section |
|-------|-------------|------|---------|
| Blog card click | /blog/[slug] | Internal link | Blog Listing |
| Sign-up (newsletter) | https://go.bhumi.ngo/Website-newsletter-sub | External | Navbar |

### External Links
| Label | Destination |
|-------|-------------|
| Sign-up (newsletter) | https://go.bhumi.ngo/Website-newsletter-sub |
| LinkedIn | https://in.linkedin.com/company/bhumiorg |
| Instagram | https://www.instagram.com/bhumiorg/?hl=en |
| Facebook | https://www.facebook.com/Bhumi.Org/ |
| Phone | tel:+918754413255 |
| Email | /cdn-cgi/l/email-protection#... |
| Google Maps | Chennai address link |

## Animations and Effects
- Section entry animations (opacity + translateY on scroll, matching Framer Motion pattern used across WSTP pages)
- Staggered animations for blog card list items
- Primary buttons: hover:bg-[#5d8c2e] transition
- Hover effects on blog cards (lift, shadow)
- No carousels observed

## Technical Stack Confirmed
- Next.js App Router (same as WSTP page)
- Same shared Navbar and Footer components
- Same design system (Section, Container, SectionHeading, PrimaryButton, animations)
- Tailwind CSS v4, Framer Motion

## Limitations
- Blog listing content is client-side rendered (Framer SPA) — not present in SSR HTML
- Individual blog post data not accessible via SSR or sitemap (only /blog route listed)
- Featured images, thumbnails, author images extracted from OG image only
- Sample blog data will be created following existing codebase patterns
