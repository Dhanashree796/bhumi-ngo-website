# Partner Page — Routes Analysis

## Source Reference
- **URL:** https://www.bhumi.ngo/partner/csr

## Main Partner Page

| Route | URL | Description |
|-------|-----|-------------|
| Partner | https://www.bhumi.ngo/partner/csr | Main Partner landing page — CSR & Corporate Partnerships |

## Child Partner Pages

No child Partner pages were identified. The Partner section consists of a single page at `/partner/csr`.

## Navigation Destinations

### From Homepage Navbar
| Link | Relative Destination | Resolved URL |
|------|---------------------|--------------|
| Partner | ./partner/csr | https://www.bhumi.ngo/partner/csr |

### From Partner Page Navbar
| Link | Relative Destination | Resolved URL |
|------|---------------------|--------------|
| About us | ../about | https://www.bhumi.ngo/about |
| Volunteer | ../join/volunteer | https://www.bhumi.ngo/join/volunteer |
| Clubs | ../join/clubs | https://www.bhumi.ngo/join/clubs |
| WSTP | ../programmes/wstp | https://www.bhumi.ngo/programmes/wstp |
| Partner | ./csr (current page) | https://www.bhumi.ngo/partner/csr |
| Careers | ../join/careers | https://www.bhumi.ngo/join/careers |
| Blogs | ../blog | https://www.bhumi.ngo/blog |
| Contact Us | ../contact | https://www.bhumi.ngo/contact |
| DONATE NOW | ../donate | https://www.bhumi.ngo/donate |
| Sign-up | https://go.bhumi.ngo/Website-newsletter-sub | https://go.bhumi.ngo/Website-newsletter-sub |

### From Partner Page Footer
| Link | Relative Destination | Resolved URL |
|------|---------------------|--------------|
| Home | ../ | https://www.bhumi.ngo/ |
| Careers At Bhumi | ../join/careers | https://www.bhumi.ngo/join/careers |
| Volunteer With Us | ../join/volunteer | https://www.bhumi.ngo/join/volunteer |
| Corporates & Partnerships | ./csr | https://www.bhumi.ngo/partner/csr |
| Terms of Service | ../about/terms-of-service#hero | https://www.bhumi.ngo/about/terms-of-service#hero |
| Privacy Policy | ../about/privacy-policy#hero | https://www.bhumi.ngo/about/privacy-policy#hero |
| Legal | ../about/legal#hero | https://www.bhumi.ngo/about/legal#hero |
| Frequently Asked Questions | ../about/faq#hero | https://www.bhumi.ngo/about/faq#hero |
| Bhumi Care | ../about/bhumi-care | https://www.bhumi.ngo/about/bhumi-care |

### Internal Page Links (on Partner page)
| Label | Destination | Section |
|-------|-------------|---------|
| Begin a Conversation | ./csr#contact | Hero |
| Get started now | ./csr#contact | WHY PARTNER WITH BHUMI |

### External Links (on Partner page)
| Label | Destination |
|-------|-------------|
| Download the Corporate Volunteering Survey Report | https://form.jotform.com/262091472303046 |
| Sign-up (newsletter) | https://go.bhumi.ngo/Website-newsletter-sub |
| LinkedIn | https://in.linkedin.com/company/bhumiorg |
| Instagram | https://www.instagram.com/bhumiorg/?hl=en |
| Facebook | https://www.facebook.com/Bhumi.Org/ |
| Phone | tel:+918754413255 |
| Email | /cdn-cgi/l/email-protection#... |
| Google Maps | Chennai address link |

## Route Structure Summary

```
/partner/csr          → Main Partner landing page (CSR & Corporate Partnerships)
```

No separate `/partner` landing page exists — navigation goes directly to `/partner/csr`. No child pages under `/partner` were identified.

## Implementation Note for Next.js App Router

The Partner page should be created at:
- **File:** `frontend/app/partner/csr/page.tsx`
- **Route URL:** `/partner/csr`
- **Shared components:** Navbar, Footer (already exist)
- **Data:** `frontend/src/data/partner.ts` (to be created, following `wstp.ts` pattern)
- **Images:** `frontend/src/data/images.ts` — add `partner.csr.*` keys
