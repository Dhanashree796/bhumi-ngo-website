# Contact Page — Routes Analysis

## Source Reference
- **URL:** https://www.bhumi.ngo/contact

## Main Contact Page

| Route | URL | Description |
|-------|-----|-------------|
| Contact | https://www.bhumi.ngo/contact | Contact Us page — contact details, office addresses, no form |

## Child Contact Pages

No child Contact pages were identified. The Contact section consists of a single page at `/contact`.

## Navigation Destinations

### From Homepage Navbar
| Link | Relative Destination | Resolved URL |
|------|---------------------|--------------|
| Contact Us | ./contact | https://www.bhumi.ngo/contact |

### From Contact Page Navbar
| Link | Relative Destination | Resolved URL |
|------|---------------------|--------------|
| About us | ../about | https://www.bhumi.ngo/about |
| Volunteer | ../join/volunteer | https://www.bhumi.ngo/join/volunteer |
| Clubs | ../join/clubs | https://www.bhumi.ngo/join/clubs |
| WSTP | ../programmes/wstp | https://www.bhumi.ngo/programmes/wstp |
| Partner | ./partner/csr | https://www.bhumi.ngo/partner/csr |
| Careers | ../join/careers | https://www.bhumi.ngo/join/careers |
| Blogs | ../blog | https://www.bhumi.ngo/blog |
| Contact Us | ./contact (current page) | https://www.bhumi.ngo/contact |
| DONATE NOW | ../donate | https://www.bhumi.ngo/donate |
| Sign-up | https://go.bhumi.ngo/Website-newsletter-sub | https://go.bhumi.ngo/Website-newsletter-sub |

### From Contact Page Footer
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

## Internal Page Links (on Contact page)

| Label | Destination | Section |
|-------|-------------|---------|
| Know More | ./about/bhumi-care#hero | Child Protection Code Of Conduct |
| Have Questions? Check our FAQs | ./about/faq | Our Regional Offices |

## External Links (on Contact page)

| Label | Destination |
|-------|-------------|
| Sign-up (newsletter) | https://go.bhumi.ngo/Website-newsletter-sub |
| Our Mail (mailto) | Cloudflare-protected email (mailto:) |
| Our Contact (tel) | tel:+918754413255 |
| Our Address (Google Maps) | https://www.google.com/maps/search/?api=1&query=Bhumi+3%2F2+Karpaga+Vinayagar+Koil+Street+Alandur+Chennai+600016 |
| Contact Us Now (Gmail compose) | https://mail.google.com/mail/u/0/?fs=1&to=contact@bhumi.ngo&tf=cm |
| Child Protection Mail (mailto) | Cloudflare-protected email (mailto:) |
| Child Protection Contact (tel) | tel link (87544-13255) |
| LinkedIn | https://in.linkedin.com/company/bhumiorg |
| Instagram | https://www.instagram.com/bhumiorg/?hl=en |
| Facebook | https://www.facebook.com/Bhumi.Org/ |
| Phone (footer) | tel:+918754413255 |
| Email (footer) | /cdn-cgi/l/email-protection#... |
| Google Maps (footer) | Chennai address link |

## Route Structure Summary

```
/contact          → Main Contact landing page (contact details only, no form)
```

No separate contact form submission endpoint exists. Contact is link-based (mailto:, tel:, Google Maps).

## Implementation Note for Next.js App Router

The Contact page should be created at:
- **File:** `frontend/app/contact/page.tsx`
- **Route URL:** `/contact`
- **Shared components:** Navbar, Footer (already exist)
- **Data:** Contact details stored inline or in a data file (no separate `contact.ts` data file needed since content is minimal and static)
- **Images:** `frontend/src/data/images.ts` — add `contact.*` keys

## Contact Data Structure (planned for implementation)

```typescript
export const contact = {
  hero: {
    heading: "Reach out.",
    subHeading: "We are here always..",
  },
  generalSupport: {
    heading: "General Support",
    contacts: [
      { label: "Our Mail", type: "email", value: "contact@bhumi.ngo" },
      { label: "Our Contact", type: "phone", value: "+91 87544-13255" },
      { label: "Our Address", type: "address", value: "3/2, Karpaga Vinayagar Koil Street, Alandur, Chennai – 600016, India" },
    ],
  },
  cta: {
    kicker: "Ready To Bring The Change?",
    heading: "Let's get to work.",
    buttonLabel: "Contact Us Now",
    mailto: "contact@bhumi.ngo",
  },
  childProtection: {
    heading: "Child Protection Code Of Conduct",
    subHeading: "Child Protection Code Of Conduct For Children of India",
    body: "If you come across any violation of a childs life, contact Bhumi's Child Protection Committee via",
    contacts: [
      { label: "Our Mail", type: "email", value: "contact@bhumi.ngo" },
      { label: "Our Contact", type: "phone", value: "87544-13255" },
    ],
    knowMoreLink: "./about/bhumi-care#hero",
  },
  regionalOffices: {
    heading: "Our Regional Offices",
    offices: [
      {
        name: "Chennai Office",
        address: "3/2, Karpaga Vinayagar Koil Street, Alandur, Chennai – 600016, India",
        faqLink: "./about/faq",
      },
    ],
  },
} as const;
```
