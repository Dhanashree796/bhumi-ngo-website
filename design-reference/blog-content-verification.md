# Blog Content Verification

## Overview
- **Blog listing route:** `/blog`
- **Blog detail route:** `/blog/[slug]`
- **Reference URL:** https://www.bhumi.ngo/blog
- **Reference blog listing:** Client-side rendered (Framer SPA) — NOT accessible via SSR
- **Sitemap:** Only `/blog` listed — no individual post routes

## Blog Posts in Recreation

| # | Slug | Title | Category | Date | Author | Read Time |
|---|------|-------|----------|------|--------|-----------|
| 1 | volunteer-journey-from-campus-to-classroom | Volunteer Journey: From Campus to Classroom | Volunteer Stories | November 2026 | Bhumi Team | 5 min read |
| 2 | whole-school-transformation-a-year-in-review | Whole School Transformation: A Year in Review | Impact | October 2026 | Bhumi Team | 7 min read |
| 3 | bhumi-clubs-ignite-young-changemakers | Bhumi Clubs Ignite Young Changemakers | Clubs | September 2026 | Bhumi Team | 6 min read |
| 4 | corporate-volunteering-that-creates-lasting-change | Corporate Volunteering That Creates Lasting Change | Corporate | August 2026 | Bhumi Team | 8 min read |
| 5 | ignite-plus-programme-expanding-stem-access | Ignite+ Programme: Expanding STEM Access | Education | July 2026 | Bhumi Team | 6 min read |
| 6 | building-smiles-scholarship-stories | Building Smiles: Scholarship Stories | Impact | June 2026 | Bhumi Team | 5 min read |

## Issues Identified

### Critical
- **All blog posts are representative sample data** — Titles, excerpts, dates, authors, and categories are fabricated based on Bhumi's known programmes. They do NOT represent actual blog posts from the reference site.
- **No actual blog article content** — The blog detail page (`/blog/[slug]`) contains only placeholder paragraphs, not real article content.
- **No actual blog thumbnails** — All 6 blog thumbnail images (`blog-1.jpg` through `blog-6.jpg`) are placeholders.
- **No actual author information** — All posts attributed to "Bhumi Team" as a placeholder.

### High
- **Blog listing not accessible via SSR** — The reference blog page is a Framer SPA. Blog post data is loaded client-side and not present in the server-rendered HTML. The Framer search index files only contained non-blog content.
- **No individual blog post URLs** — The sitemap only lists `/blog`. Individual post URLs follow the pattern `/blog/[slug]` but actual slugs are unknown.
- **No blog categories/tags verified** — Categories (Volunteer Stories, Impact, Clubs, Corporate, Education) are inferred from Bhumi's programme areas, not verified against the reference.

### Medium
- **Blog detail page content is placeholder** — The article body contains generic placeholder text instead of real article content.
- **No related articles section** — The reference may have a "related articles" or "read next" section that was not captured.
- **No social sharing elements** — Social sharing buttons (if present on reference) were not captured.
- **No pagination or load-more** — The reference may have pagination that was not captured.

### Low
- **No search functionality** — If the reference has blog search, it was not captured.
- **No author avatars** — Only one placeholder author avatar exists.

## What Is NOT Invented
- Page title: "Bhumi Blog - Volunteer Stories, Events & Impact Updates" ✅ (from meta tags)
- Meta description: "Stories from the Bhumi community..." ✅ (from meta tags)
- OG image URL: https://framerusercontent.com/images/YFJ6tqyfjZ4Qrll2e7YAioL6Ws.jpg ✅
- Navigation links and footer links ✅ (from SSR HTML)
- Route pattern: `/blog` and `/blog/[slug]` ✅ (inferred from Next.js conventions)

## What IS Invented (Must Be Replaced)
- All 6 blog post titles
- All 6 blog post excerpts
- All 6 blog post dates
- All 6 blog post categories
- All 6 blog post read times
- All 6 blog thumbnail images
- Author name ("Bhumi Team")
- Article body content on detail pages

## Recommended Next Steps
1. **Manual inspection** of https://www.bhumi.ngo/blog using browser DevTools to capture actual blog post data
2. **Extract actual blog post URLs** by clicking through the live site
3. **Download actual blog thumbnails** from the reference site
4. **Replace sample data** in `frontend/src/data/blogs.ts` with real content
5. **Replace placeholder images** in `public/images/blogs/`
6. **Update blog detail pages** with real article content

## Status
- **Blog listing page:** ✅ Implemented with sample data
- **Blog detail page:** ✅ Implemented with sample data
- **Actual content:** ❌ Not yet sourced from reference
- **Actual images:** ❌ Not yet sourced from reference
