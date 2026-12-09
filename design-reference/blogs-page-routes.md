# Blogs Page — Routes Analysis

## Source Reference
- **URL:** https://www.bhumi.ngo/blog

## Main Blogs Page

| Route | URL | Description |
|-------|-----|-------------|
| Blogs | https://www.bhumi.ngo/blog | Main Blogs landing page — volunteer stories, event recaps, impact updates |

## Child Blog Pages

No individual blog post routes were identified in the sitemap. The sitemap lists only `/blog` as a single route. Blog detail pages are rendered client-side by the Framer SPA.

Expected blog detail route pattern: **`/blog/[slug]`** (Next.js dynamic route)

## Navigation Destinations

### From Homepage Navbar
| Link | Relative Destination | Resolved URL |
|------|---------------------|--------------|
| Blogs | ./blog | https://www.bhumi.ngo/blog |

### From Blogs Page Navbar
| Link | Relative Destination | Resolved URL |
|------|---------------------|--------------|
| About us | ../about | https://www.bhumi.ngo/about |
| Volunteer | ../join/volunteer | https://www.bhumi.ngo/join/volunteer |
| Clubs | ../join/clubs | https://www.bhumi.ngo/join/clubs |
| WSTP | ../programmes/wstp | https://www.bhumi.ngo/programmes/wstp |
| Partner | ./partner/csr | https://www.bhumi.ngo/partner/csr |
| Careers | ../join/careers | https://www.bhumi.ngo/join/careers |
| Blogs | ./blog (current page) | https://www.bhumi.ngo/blog |
| Contact Us | ../contact | https://www.bhumi.ngo/contact |
| DONATE NOW | ../donate | https://www.bhumi.ngo/donate |
| Sign-up | https://go.bhumi.ngo/Website-newsletter-sub | https://go.bhumi.ngo/Website-newsletter-sub |

### From Blogs Page Footer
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

## Internal Page Links (on Blogs page)

| Label | Destination | Section |
|-------|-------------|---------|
| Blog card click | /blog/[slug] | Blog Listing |

## External Links (on Blogs page)

| Label | Destination |
|-------|-------------|
| Sign-up (newsletter) | https://go.bhumi.ngo/Website-newsletter-sub |
| LinkedIn | https://in.linkedin.com/company/bhumiorg |
| Instagram | https://www.instagram.com/bhumiorg/?hl=en |
| Facebook | https://www.facebook.com/Bhumi.Org/ |
| Phone | tel:+918754413255 |
| Email | /cdn-cgi/l/email-protection#... |
| Google Maps | Chennai address link |

## Route Structure Summary

```
/blog                 → Main Blogs landing page (listing)
/blog/[slug]          → Individual blog post detail page (dynamic route)
```

## Implementation Note for Next.js App Router

The Blogs page should be created at:
- **Listing page:** `frontend/app/blog/page.tsx` — Route URL: `/blog`
- **Detail page:** `frontend/app/blog/[slug]/page.tsx` — Route URL: `/blog/[slug]`
- **Shared components:** Navbar, Footer (already exist)
- **Data:** `frontend/src/data/blogs.ts` (to be created, following `partner.ts`/`wstp.ts` pattern)
- **Images:** `frontend/src/data/images.ts` — add `blogs.*` keys

## Blog Data Structure (planned)

```typescript
export const blogs = {
  hero: {
    heading: "Bhumi Blog - Volunteer Stories, Events & Impact Updates",
    description: "Stories from the Bhumi community - volunteer journeys, event recaps and impact updates from India's largest youth volunteering movement, since 2010.",
  },
  posts: [
    {
      slug: "volunteer-journey-campus-to-classroom",
      title: "Volunteer Journey: From Campus to Classroom",
      category: "Volunteer Stories",
      excerpt: "...",
      date: "November 2026",
      author: "Bhumi Team",
      image: "/images/blogs/blog-1.jpg",
      readTime: "5 min read",
    },
    // ... more posts
  ],
} as const;
```
