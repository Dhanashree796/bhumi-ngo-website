# Bhumi Clubs Page - Image Inventory

## Image Asset Mapping (from framer HTML source)

| Section | Purpose | Source URL | Local Path (planned) | Dimensions |
|---------|---------|------------|----------------------|------------|
| OG / share card | Social preview | framerusercontent.com/assets/YFJ6tqyfjZ4Qrll2e7YAioL6Ws.jpg | public/images/clubs/og-image.jpg | — |
| Favicon | Browser icon | framerusercontent.com/images/2im5zDVmNgSg8WlPIjGPvCWvH4.png | public/favicon.png | — |
| Hero | Hero background / main visual | framerusercontent.com/images/Bsg1hK1baQ3AQEqoPFJDjkVL7nE.jpg | public/images/clubs/hero.jpg | 8192x5464 |
| Hero alt | Hero PNG variant | framerusercontent.com/images/BJliks6j6Z1QTgRr1zziuqs5Lmo.png | public/images/clubs/hero-alt.png | 2834x3184 |
| Video | Hero motion clip | framerusercontent.com/assets/xYYWaj7wCU5zSQH0eXvSaS19wo.mp4 | public/images/clubs/hero-video.mp4 | — |
| Education | Foundational Literacy & Numeracy | (from hero set) | public/images/clubs/education.jpg | — |
| Skill-Ed | Virtual Skill Development | framerusercontent.com/images/lcfYxeDs47N4b0SPNd7pJI8VPU.jpg | public/images/clubs/skill-ed.jpg | 4096x3072 |
| Eco-Champs | Environmental Education | framerusercontent.com/images/wknq9J8CcNx7EKCqz9hh0RWSZc.jpg | public/images/clubs/eco-champs.jpg | 8192x5464 |
| Environment | Environment impact highlights | framerusercontent.com/images/h0BpHQmdJFNfPZrXWVrgOmHdey0.jpg | public/images/clubs/environment.jpg | 3392x5088 |
| College Clubs | Campus / student life | framerusercontent.com/images/Vefz8b3HwFp6buOrxp17UEvqJpI.png | public/images/clubs/college-clubs.png | 2400x1512 |
| Small icon | Decorative icon | framerusercontent.com/images/iEWVrMlbeekRFXVM24hEvbJMk.png | public/images/clubs/icon-small.png | 76x56 |

## Local Image Download Plan
Images should be downloaded from framerusercontent.com URLs and placed under:
- `frontend/public/images/clubs/`

Each image needs:
1. Desktop variant (full resolution)
2. Tablet/mobile variant (scaled down via framer `scale-down-to` params where available)

## Image Key References for Code
File: `frontend/src/data/images.ts` — add `clubs` key:
```ts
clubs: {
  hero: '/images/clubs/hero.jpg',
  heroAlt: '/images/clubs/hero-alt.png',
  video: '/images/clubs/hero-video.mp4',
  education: '/images/clubs/education.jpg',
  skillEd: '/images/clubs/skill-ed.jpg',
  ecoChamps: '/images/clubs/eco-champs.jpg',
  environment: '/images/clubs/environment.jpg',
  collegeClubs: '/images/clubs/college-clubs.png',
  iconSmall: '/images/clubs/icon-small.png',
  og: '/images/clubs/og-image.jpg',
}
```

## Placeholder Strategy
Until images are downloaded, use:
- Colored divs matching brand colors (#ff9f1c, #96d158, #fff1cc)
- Lucide React icons for section illustrations
- `next/image` with `blurDataURL` or placeholder blobs
