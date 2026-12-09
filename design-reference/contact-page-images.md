# Contact Page — Image Asset Inventory

## Source Reference
- **URL:** https://www.bhumi.ngo/contact

## Image Assets

### Shared Chrome
| Asset | Source URL | Suggested Local Path | Section | Type | Notes |
|-------|------------|---------------------|---------|------|-------|
| Logo (navbar/footer) | https://framerusercontent.com/images/iEWVrMlbeekRFXVM24hEvbJMk.png | /placeholder-logo.svg | Shared | Logo | 76x56 PNG, already exists as /placeholder-logo.svg |
| Favicon | https://framerusercontent.com/images/2im5zDVmNgSg8WlPIjGPvCWvH4.png | /placeholder-logo.svg | Shared | Favicon | Already exists |

### Section: Hero / Page Header
| Asset | Source URL | Suggested Local Path | Section | Type | Notes |
|-------|------------|---------------------|---------|------|-------|
| OG / Featured image | https://framerusercontent.com/assets/YFJ6tqyfjZ4Qrll2e7YAioL6Ws.jpg | /images/contact/hero.jpg | Hero | Featured image | Replaceable through images.ts |

## Image Notes

- **No section-specific illustrations:** The Contact page does not have dedicated illustrations or hero images beyond the shared logo and OG image. Content is text-based contact details (email, phone, address).
- **No map image embedded:** The address is linked to Google Maps externally, not displayed as an embedded map image.
- **No form-related images:** Since there is no contact form, there are no form illustration assets.
- **All images must be locally replaceable through `frontend/src/data/images.ts`**
- **Suggested local path pattern:** `/images/contact/{asset-name}.jpg`
- **Image types:** JPG for photos, SVG for logos/icons
- **Dimensions:** Logo is 76x56px (from HTML). Other dimensions not available from SSR.

## Data Centralization

All image paths must be stored in:
- **File:** `frontend/src/data/images.ts`
- **Pattern:** `images.contact.{section}.{asset}` following existing conventions

## Video Assets

No video assets were identified on the Contact page.

## External Assets

- **Social media icons:** Lucide React (already available in project dependencies)
- **Newsletter sign-up:** https://go.bhumi.ngo/Website-newsletter-sub (external link, not an image)
- **Google Maps:** External link for address (not an embedded map)
