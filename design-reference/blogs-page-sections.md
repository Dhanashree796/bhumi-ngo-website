# Blogs Page — Section-by-Section Breakdown

## Source Reference
- **URL:** https://www.bhumi.ngo/blog

## Section Order (top to bottom)

### Shared Chrome
1. **Navbar** (top)
   - Logo (top left)
   - Nav links: About us, Volunteer, Clubs, WSTP, Partner, Careers, Blogs (current), Contact Us, DONATE NOW, Sign-up
   - Desktop + Phone responsive variants

2. **Footer** (bottom)
   - Navigation: Home, Careers At Bhumi, Volunteer With Us, Corporates & Partnerships, Terms of Service, Privacy Policy, Legal, FAQ, Bhumi Care
   - Social Connect: LinkedIn, Instagram, Facebook
   - Contact: Phone, Email, Address (Chennai)

---

## Section: Hero / Page Header

- **Kicker:** (none observed — hero is meta-level)
- **Heading:** "Bhumi Blog - Volunteer Stories, Events & Impact Updates"
- **Body:** "Stories from the Bhumi community - volunteer journeys, event recaps and impact updates from India's largest youth volunteering movement, since 2010."
- **Hero/Featured Image:** https://framerusercontent.com/images/YFJ6tqyfjZ4Qrll2e7YAioL6Ws.jpg → /images/blogs/hero.jpg

---

## Section: Blog Listing

- **Layout:** Grid of blog cards
- **Blog Card Structure:**
  - Thumbnail image (top of card)
  - Category tag / label
  - Title (heading)
  - Excerpt / description
  - Publication date
  - Author name
  - Reading time (optional)
- **Hover effects:** Card lift, shadow on hover
- **Click destination:** /blog/[slug]

### Sample Blog Posts (representative data — actual posts are client-side rendered)

| # | Title | Category | Date | Author |
|---|-------|----------|------|--------|
| 1 | Volunteer Journey: From Campus to Classroom | Volunteer Stories | TBD | TBD |
| 2 | Whole School Transformation: A Year in Review | Impact | TBD | TBD |
| 3 | Bhumi Clubs Ignite Young Changemakers | Clubs | TBD | TBD |
| 4 | Corporate Volunteering That Creates Lasting Change | Corporate | TBD | TBD |
| 5 | Ignite+ Programme: Expanding STEM Access | Education | TBD | TBD |
| 6 | Building Smiles: Scholarship Stories | Impact | TBD | TBD |

### Content Hierarchy

```
H1: Bhumi Blog - Volunteer Stories, Events & Impact Updates
  P: Stories from the Bhumi community - volunteer journeys, event recaps and impact updates...

Blog Card ×N:
  Image: /images/blogs/blog-{n}.jpg
  Category: Volunteer Stories | Impact | Education | Clubs | Corporate
  Title: [Blog post title]
  Excerpt: [Short description]
  Date: [Publication date]
  Author: [Author name]
  Link → /blog/[slug]
```

---

## Content Hierarchy

```
Navbar
Hero / Page Header
  Heading: Bhumi Blog - Volunteer Stories, Events & Impact Updates
  Description: Stories from the Bhumi community...
  Featured Image: /images/blogs/hero.jpg
Blog Listing
  Blog Card 1
  Blog Card 2
  Blog Card 3
  ...
Footer
```

---

## Buttons and Destinations

| Button Label | Destination | Section |
|--------------|-------------|---------|
| Blog card click | /blog/[slug] | Blog Listing |

## Layout Description

- **Container pattern:** max-width constrained, centered content
- **Section padding:** Alternating white and cream backgrounds
- **Card design:** Thumbnail image, category badge, title, excerpt, meta (date, author), rounded corners, subtle borders
- **Typography:** Large headings (text-5xl to text-7xl), body text-lg to text-xl
- **Spacing:** Generous whitespace between sections
- **Responsive:** Single column on mobile, multi-column grid on desktop
