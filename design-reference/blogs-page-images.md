# Blogs Page — Image Asset Inventory

## Source Reference
- **URL:** https://www.bhumi.ngo/blog

## Image Assets

### Section: Hero / Page Header
| Asset | Source URL | Suggested Local Path | Section | Type | Notes |
|-------|------------|---------------------|---------|------|-------|
| Featured / OG image | https://framerusercontent.com/images/YFJ6tqyfjZ4Qrll2e7YAioL6Ws.jpg | /images/blogs/hero.jpg | Hero | Featured image | Replaceable through images.ts |
| Favicon | https://framerusercontent.com/images/2im5zDVmNgSg8WlPIjGPvCWvH4.png | /placeholder-logo.svg | Shared | Logo | Already exists |

### Section: Blog Listing
| Asset | Source URL | Suggested Local Path | Section | Type | Notes |
|-------|------------|---------------------|---------|------|-------|
| Blog thumbnails (×N) | TBD — client-side rendered, not in SSR | /images/blogs/blog-1.jpg through /images/blogs/blog-N.jpg | Blog Listing | Thumbnails | One per blog post, replaceable through images.ts |
| Author avatars (×N) | TBD — client-side rendered, not in SSR | /images/blogs/authors/author-{n}.jpg | Blog Listing | Author avatars | Optional, replaceable through images.ts |

## Image Notes

- **Markdown conversion limitation:** Image URLs were not captured in the web fetch (converted to text only). Only the OG/featured image URL was captured from meta tags.
- **Client-side rendered content:** Blog thumbnails and author avatars are rendered by the Framer SPA and not present in SSR HTML. Exact original image URLs must be obtained by inspecting the live page's rendered HTML or browser DevTools during implementation.
- **All images must be locally replaceable through `frontend/src/data/images.ts`**
- **Suggested local path pattern:** `/images/blogs/{asset-name}.jpg` or `/images/blogs/authors/{author-name}.jpg`
- **Image types:** JPG recommended for blog photos (consistent with clubs page pattern using .jpg files)
- **Dimensions:** Not available — to be determined during implementation

## Data Centralization

All image paths must be stored in:
- **File:** `frontend/src/data/images.ts`
- **Pattern:** `images.blogs.{section}.{asset}` following existing conventions

## Video Assets

No video assets were identified on the Blogs page.

## External Assets

- **Social media icons:** Lucide React (already available in project dependencies)
- **Newsletter sign-up:** https://go.bhumi.ngo/Website-newsletter-sub (external link, not an image)
