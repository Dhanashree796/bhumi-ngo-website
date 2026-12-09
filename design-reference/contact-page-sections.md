# Contact Page — Section-by-Section Breakdown

## Source Reference
- **URL:** https://www.bhumi.ngo/contact

## Section Order (top to bottom)

### Shared Chrome
1. **Navbar** (top)
   - Logo (top left)
   - Nav links: About us, Volunteer, Clubs, WSTP, Partner, Careers, Blogs, Contact Us (current), DONATE NOW, Sign-up
   - Desktop + Phone responsive variants

2. **Footer** (bottom)
   - Navigation: Home, Careers At Bhumi, Volunteer With Us, Corporates & Partnerships, Terms of Service, Privacy Policy, Legal, FAQ, Bhumi Care
   - Social Connect: LinkedIn, Instagram, Facebook
   - Contact: Phone, Email, Address (Chennai)

---

## Section: Hero / Page Header

- **Heading:** "Reach out."
- **Sub-heading:** "We are here always.."
- **Layout:** Centered text, large heading

---

## Section: General Support

- **Heading:** "General Support"
- **Contact cards (3):**
  1. **Our Mail** — [email protected] (Cloudflare email-protection encoded, mailto link)
  2. **Our Contact** — 87544-13255 (tel:+918754413255 link)
  3. **Our Address** — 3/2, Karpaga Vinayagar Koil Street, Alandur, Chennai – 600016, India (Google Maps link)

---

## Section: Ready To Bring The Change / Let's get to work

- **Kicker:** "Ready To Bring The Change?"
- **Heading:** "Let's get to work."
- **CTA:** "Contact Us Now" → https://mail.google.com/mail/u/0/?fs=1&to=contact@bhumi.ngo&tf=cm (opens Gmail compose pre-filled with contact@bhumi.ngo)

---

## Section: Child Protection Code Of Conduct

- **Heading:** "Child Protection Code Of Conduct"
- **Sub-heading:** "Child Protection Code Of Conduct For Children of India"
- **Body:** "If you come across any violation of a childs life, contact Bhumi's Child Protection Committee via"
- **Contact cards (2):**
  1. **Our Mail** — [email protected] (mailto link)
  2. **Our Contact** — 87544-13255 (tel link)
- **Link:** "Know More" → ./about/bhumi-care#hero

---

## Section: Our Regional Offices

- **Heading:** "Our Regional"
- **Sub-heading:** "Offices"
- **Office card:**
  - **Chennai Office**
  - Address: 3/2, Karpaga Vinayagar Koil Street, Alandur, Chennai – 600016, India (Google Maps link)
- **Link:** "Have Questions? Check our FAQs" → ./about/faq

---

## Content Hierarchy

```
Navbar
Hero / Page Header
  H1: Reach out.
  P: We are here always..

General Support
  H2: General Support
  Contact Card ×3:
    Our Mail → mailto (Cloudflare-protected)
    Our Contact → tel:+918754413255
    Our Address → Google Maps link

Ready To Bring The Change / Let's get to work
  Kicker: Ready To Bring The Change?
  H2: Let's get to work.
  Button: Contact Us Now → mailto (Gmail compose)

Child Protection Code Of Conduct
  H2: Child Protection Code Of Conduct
  P: Child Protection Code Of Conduct For Children of India
  P: If you come across any violation of a childs life, contact Bhumi's Child Protection Committee via
  Contact Card ×2:
    Our Mail → mailto
    Our Contact → tel link
  Link: Know More → ./about/bhumi-care#hero

Our Regional Offices
  H2: Our Regional Offices
  Office Card:
    Chennai Office
    Address → Google Maps link
  Link: Have Questions? Check our FAQs → ./about/faq

Footer
```

---

## Layout Description

- **Container pattern:** max-width constrained, centered content
- **Section padding:** Alternating white and cream backgrounds
- **Card design:** Contact detail cards with icon + text, subtle borders, rounded corners
- **Typography:** Large headings (text-5xl to text-7xl), body text-lg to text-xl
- **Spacing:** Generous whitespace between sections
- **Responsive:** Single column on mobile, multi-column on desktop

---

## Buttons and Destinations

| Button Label | Destination | Section |
|--------------|-------------|---------|
| Our Mail | mailto (Cloudflare-protected) | General Support |
| Our Contact | tel:+918754413255 | General Support |
| Our Address | Google Maps link | General Support |
| Contact Us Now | https://mail.google.com/mail/u/0/?fs=1&to=contact@bhumi.ngo&tf=cm | Ready To Bring The Change |
| Know More | ./about/bhumi-care#hero | Child Protection Code Of Conduct |
| Have Questions? Check our FAQs | ./about/faq | Our Regional Offices |
