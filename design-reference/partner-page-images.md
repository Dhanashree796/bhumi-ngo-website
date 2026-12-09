# Partner Page — Image Asset Inventory

## Source Reference
- **URL:** https://www.bhumi.ngo/partner/csr

## Image Assets

### Section 1: Hero
| Asset | Source URL | Suggested Local Path | Section | Type | Notes |
|-------|------------|---------------------|---------|------|-------|
| Hero image / background | TBD — not extracted from markdown conversion | /images/partner/csr/hero.svg | Hero | Illustration/background | Replaceable through images.ts |
| Logo (navbar) | /placeholder-logo.svg | /placeholder-logo.svg | Shared | Logo | Already exists |

### Section 2: Trusted Organisations
| Asset | Source URL | Suggested Local Path | Section | Type | Notes |
|-------|------------|---------------------|---------|------|-------|
| Partner logos (×N) | TBD — not extracted from markdown conversion | /images/partner/csr/trusted/logo-{n}.svg | Trusted Organisations | Logo grid | Replaceable through images.ts |

### Section 3: WHO WE ARE
| Asset | Source URL | Suggested Local Path | Section | Type | Notes |
|-------|------------|---------------------|---------|------|-------|
| Hero/illustration | TBD — not extracted from markdown conversion | /images/partner/csr/who-we-are.svg | WHO WE ARE | Illustration | Replaceable through images.ts |

### Section 4: Corporate Volunteering Types
| Asset | Source URL | Suggested Local Path | Section | Type | Notes |
|-------|------------|---------------------|---------|------|-------|
| Volunteering type icons/images (×6) | TBD — not extracted from markdown conversion | /images/partner/csr/volunteering/type-{n}.svg | Corporate Volunteering Types | Icons/illustrations | One per type (01–06) |
| Volunteering hero image | TBD — not extracted from markdown conversion | /images/partner/csr/volunteering/hero.svg | Corporate Volunteering Types | Illustration | Replaceable through images.ts |

### Section 5: WHY PARTNER WITH BHUMI
| Asset | Source URL | Suggested Local Path | Section | Type | Notes |
|-------|------------|---------------------|---------|------|-------|
| Reason icons (×5) | TBD — not extracted from markdown conversion | /images/partner/csr/why-partner/reason-{n}.svg | WHY PARTNER WITH BHUMI | Icons | One per reason (1–5) |

### Section 6: Join hands with Bhumi
| Asset | Source URL | Suggested Local Path | Section | Type | Notes |
|-------|------------|---------------------|---------|------|-------|
| CTA illustration | TBD — not extracted from markdown conversion | /images/partner/csr/final-cta.svg | Join hands with Bhumi | Illustration | Replaceable through images.ts |

## Image Notes

- **Markdown conversion limitation:** Image URLs were not captured in the web fetch (converted to text only). Exact original image URLs must be obtained by inspecting the live page's HTML source during implementation.
- **All images must be locally replaceable through `frontend/src/data/images.ts`**
- **Suggested local path pattern:** `/images/partner/csr/{section}/{asset-name}.svg`
- **Image types:** SVGs preferred (consistent with WSTP page pattern using .svg files)
- **Dimensions:** Not available from markdown conversion — to be determined during implementation

## Data Centralization

All image paths must be stored in:
- **File:** `frontend/src/data/images.ts`
- **Pattern:** `images.partner.csr.{section}.{asset}` following existing conventions

## Video Assets

No video assets were identified on the Partner page.

## External Assets

- **JotForm survey report:** https://form.jotform.com/262091472303046 (external link, not an image)
- **Social media icons:** Lucide React (already available in project dependencies)
