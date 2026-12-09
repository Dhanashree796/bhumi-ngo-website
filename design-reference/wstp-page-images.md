# WSTP Page - Image and Asset Inventory

## Image Asset Mapping (from Framer HTML source)

| # | Section | Purpose | Source URL | Suggested Local Filename | Type |
|---|---------|---------|------------|--------------------------|------|
| 1 | OG / share card | Social preview | https://framerusercontent.com/assets/YFJ6tqyfjZ4Qrll2e7YAioL6Ws.jpg | public/images/wstp/og-image.jpg | OG image |
| 2 | Favicon | Browser icon | https://framerusercontent.com/images/2im5zDVmNgSg8WlPIjGPvCWvH4.png | public/favicon.png | Favicon |
| 3 | Hero | Hero background / main visual | (from hero set — see note below) | public/images/wstp/hero.jpg | Hero image |
| 4 | Bhumi Fellowship | Program illustration | TBD | public/images/wstp/bhumi-fellowship.jpg | Card image |
| 5 | STEM Programme | Program illustration | TBD | public/images/wstp/stem-programme.jpg | Card image |
| 6 | Ignite+ | Program illustration | TBD | public/images/wstp/ignite-plus.jpg | Card image |
| 7 | Bring Smiles Scholarship | Program illustration | TBD | public/images/wstp/bring-smiles.jpg | Card image |
| 8 | Stories of Change | Testimonial/story images | TBD | public/images/wstp/stories/ | Story images |
| 9 | Final CTA | Background/decoration | TBD | public/images/wstp/cta-bg.jpg | Background |

**Note:** The WSTP page HTML was truncated in the fetch, so body content image URLs (hero, program cards, story images) were not fully extractable from the SSR markup. These images need to be identified by inspecting the live page directly or the Framer source. The OG image and favicon are confirmed.

## Image Download Plan

Images should be downloaded and placed under:
- `frontend/public/images/wstp/`

Subfolders:
- `frontend/public/images/wstp/stories/` — for Stories of Change testimonial images

Each image should have:
1. Desktop variant (full resolution)
2. Tablet/mobile variant (scaled down)

## Local Image Path References for Code

File: `frontend/src/data/images.ts` — add `wstp` key:

```ts
wstp: {
  hero: {
    src: '/images/wstp/hero.jpg',
    alt: 'WSTP - Whole School Transformation Programme',
  },
  og: {
    src: '/images/wstp/og-image.jpg',
    alt: 'WSTP OG image',
  },
  programs: {
    fellowship: {
      src: '/images/wstp/bhumi-fellowship.jpg',
      alt: 'Bhumi Fellowship program',
    },
    stem: {
      src: '/images/wstp/stem-programme.jpg',
      alt: 'STEM Programme',
    },
    ignite: {
      src: '/images/wstp/ignite-plus.jpg',
      alt: 'Ignite+ program',
    },
    bringsmiles: {
      src: '/images/wstp/bring-smiles.jpg',
      alt: 'Bring Smiles Scholarship',
    },
  },
  stories: [
    { src: '/images/wstp/stories/classroom.jpg', alt: 'Inside the classroom story' },
    { src: '/images/wstp/stories/school-leader.jpg', alt: 'Across the school story' },
    { src: '/images/wstp/stories/scholar.jpg', alt: 'Beyond the school gate story' },
  ],
}
```

## Placeholder Strategy

Until images are identified and downloaded:
- Use colored divs matching brand colors (#43b55a green, #f7f6f0 cream, #f4ac3b orange)
- Use Lucide React icons for section illustrations
- `next/image` with placeholder blur or solid color fallback

## Asset Categories

| Category | Count | Examples |
|----------|-------|----------|
| Hero images | 1 | Main WSTP hero visual |
| Program card images | 4 | Fellowship, STEM, Ignite+, Bring Smiles |
| Story images | 3 | Classroom, school leader, scholar |
| OG/Social | 1 | Share preview image |
| Favicon | 1 | Browser tab icon |
| Background | 0+ | Section backgrounds (may be CSS-only) |
| Video | 0 | No video assets identified |

## External Asset Domains

- framerusercontent.com — all images and fonts
- fonts.gstatic.com — Google Fonts (Bricolage Grotesque, Geist, Onest, Urbanist, etc.)
