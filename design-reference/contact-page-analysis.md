# Contact Page Analysis

## Source Reference
- **URL:** https://www.bhumi.ngo/contact
- **Page title:** Contact Bhumi- Connect With Our Team
- **Meta description:** Get in touch with Bhumi for volunteering, partnerships, careers, donations, and other enquiries. Connect with our team to learn more about our work.
- **Navigation path:** Contact Us → /contact
- **Published:** Nov 30, 2026, 12:12 PM UTC

## Page URL
**https://www.bhumi.ngo/contact**

## Brand Colors and Typography

### Colors Observed
| Usage | Description |
|-------|-------------|
| Headings | Text black (#000 / near black) |
| Body text | text-black/80 |
| Primary brand color | Green (#75ac39) — used for PrimaryButton backgrounds |
| Primary button hover | #5d8c2e |
| Accent | Orange (#f4ac3b / #f39c12) — secondary accents (newsletter Sign-up button) |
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

### Navbar Links (from /contact page)
| Link | Destination |
|------|-------------|
| About us | ../about |
| Volunteer | ../join/volunteer |
| Clubs | ../join/clubs |
| WSTP | ../programmes/wstp |
| Partner | ./partner/csr |
| Careers | ../join/careers |
| Blogs | ../blog |
| Contact Us | ./contact (current page) |
| DONATE NOW | ../donate |
| Sign-up | https://go.bhumi.ngo/Website-newsletter-sub |

### Footer Links (from /contact page)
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
2. **Hero / Page Header** — kicker-less heading "Reach out.", sub-heading "We are here always.."
3. **General Support** — email, phone, address contact cards
4. **Ready To Bring The Change / Let's get to work** — CTA section with mailto link
5. **Child Protection Code Of Conduct** — child protection info with "Know More" link
6. **Our Regional Offices** — Chennai office address + FAQ link
7. **Footer** (bottom) — shared footer component

## Interactive Elements

### Buttons and CTAs
| Label | Destination | Type | Section |
|-------|-------------|------|---------|
| Our Mail | mailto: (Cloudflare-protected email) | External (mailto) | General Support |
| Our Contact | tel:+918754413255 | External (tel) | General Support |
| Our Address | Google Maps link | External | General Support |
| Contact Us Now | https://mail.google.com/mail/u/0/?fs=1&to=contact@bhumi.ngo&tf=cm | External (mailto via Gmail) | Ready To Bring The Change |
| Know More | ./about/bhumi-care#hero | Internal anchor | Child Protection Code Of Conduct |
| Have Questions? Check our FAQs | ./about/faq | Internal | Our Regional Offices |
| Sign-up (newsletter) | https://go.bhumi.ngo/Website-newsletter-sub | External | Footer / Navbar |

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
| Contact Us Now (mailto) | https://mail.google.com/mail/u/0/?fs=1&to=contact@bhumi.ngo&tf=cm |

## Contact Details

### General Support
| Field | Value |
|-------|-------|
| Email | [email protected] (Cloudflare email-protection encoded) |
| Phone | +91 87544-13255 |
| Address | 3/2, Karpaga Vinayagar Koil Street, Alandur, Chennai – 600016, India |

### Child Protection Committee
| Field | Value |
|-------|-------|
| Email | [email protected] (same as general) |
| Phone | 87544-13255 |

### Chennai Regional Office
| Field | Value |
|-------|-------|
| Address | 3/2, Karpaga Vinayagar Koil Street, Alandur, Chennai – 600016, India |

## Form Analysis

**No contact form is present on this page.** The Contact Us page does not include a traditional HTML form with input fields. Instead, contact is facilitated through:

- Mailto links (email)
- Tel links (phone)
- Google Maps link (address)
- External Gmail compose link ("Contact Us Now" CTA)

### Form Field Inventory
| # | Label | Input Type | Required | Placeholder | Validation | Submit Button |
|---|-------|------------|----------|-------------|------------|---------------|
| — | N/A | N/A | — | — | — | — |

**No form fields exist.** Contact is initiated via direct links rather than a form submission.

## Submission Behavior

No backend form submission exists. User interactions:
- Clicking "Our Mail" → opens default email client with Cloudflare-decoded email address
- Clicking "Our Contact" → initiates phone call via tel: protocol
- Clicking "Our Address" → opens Google Maps in new tab
- Clicking "Contact Us Now" → opens Gmail compose window pre-filled with contact@bhumi.ngo
- Clicking "Know More" → navigates to ./about/bhumi-care#hero
- Clicking "Have Questions? Check our FAQs" → navigates to ./about/faq

## Animations and Effects

- Section entry animations (opacity + translateY on scroll, matching Framer Motion pattern used across WSTP pages)
- Staggered animations for list items (confirmed in __framer__appearAnimationsContent: scale 1.15→1, opacity 0.4→1, y 24→0 with spring/tween transitions)
- Primary buttons: hover:bg-[#5d8c2e] transition
- No carousels observed

## Technical Stack Confirmed
- Next.js App Router (same as WSTP page)
- Same shared Navbar and Footer components
- Same design system (Section, Container, SectionHeading, PrimaryButton, animations)
- Tailwind CSS v4, Framer Motion

## Limitations
- No contact form exists — contact is link-based only
- Email addresses are Cloudflare-protected (email-protection encoding)
- Exact pixel dimensions for images not available from SSR
