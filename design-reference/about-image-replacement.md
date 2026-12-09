# About Us Image Replacement Report

## Images Replaced

| Section | Old Image | New Image | Source | Licence |
|---|---|---|---|---|
| Hero | about/about-hero.svg | about/hero/about-hero.jpg | Unsplash | Unsplash License (free) |
| Leadership (8 portraits) | about/leadership/*.svg | about/leadership/*.jpg | Unsplash | Unsplash License (free) |

## Leadership Portraits
- ayyanar-elumalai.jpg
- bhargav-chandrababu.jpg
- dr-prahalathan-k.jpg
- ganapathy-krishnan-h.jpg
- lokesh-rekapalli.jpg
- neha-shrivastava.jpg
- vaishnavi-srinivasan.jpg
- vivek-agrawal.jpg

## Values Icons (kept as SVG)
- ownership.svg, collaboration.svg, nurturing-care.svg (these are icons, not photographs)

## Hero Changes
- Converted from split layout (image left, text right) to full-width background image
- Dark gradient overlay (darker left, lighter right)
- "Change Tomorrow." in orange italic serif font
- Text layered over background image

## Files Modified
- frontend/src/components/about/AboutHero.tsx
- frontend/src/data/images.ts

## Remaining
- BhumiValues icons (SVG - these are icons, not photographs, acceptable)
- MissionSection, VisionSection, BhumiCareSection - need to check for images

## Story Section (Newly Added)
- Created StorySection component
- Story paragraph moved from hero body to separate section
- Added large landscape image (story-children.jpg) from Unsplash
- Image shows group of Indian children in community setting
- Section order: Hero -> StorySection -> Mission -> Vision -> Values -> Leadership -> BhumiCare -> Policies
- Image: aspect-[16/9], rounded-2xl, shadow-2xl

## Complete About Us Page Image Inventory
1. Hero - about/hero/about-hero.jpg (Unsplash)
2. Story - about/story-children.jpg (Unsplash)
3. Leadership - about/leadership/*.jpg x8 (Unsplash)
4. Values - SVG icons (ownership, collaboration, nurturing-care) - kept as icons

## Total Images: 10 photographs + 3 SVG icons
- All photographs from Unsplash (free license, no attribution required)
- No hotlinked images
- All images stored locally

## Mission and Vision Sections (Updated)
- MissionSection: Converted to two-column layout (text left, image right)
- VisionSection: Converted to two-column layout (image left, text right)
- Orange pill labels for OUR MISSION and OUR VISION
- Bold dark typography for statements
- Rounded corners (rounded-2xl) with shadow-2xl
- Mission image: about/mission.jpg (Unsplash, free license)
- Vision image: about/vision.jpg (Unsplash, free license)
- Responsive: Stacks vertically on mobile

## Bhumi Values Section (Rewritten)
- Converted from 3 grey cards to editorial layout
- Orange pill 'BHUMI VALUES'
- Heading: 'Together, we build' (bold) + 'lasting impact.' (light)
- Introductory paragraph from about data
- Green panel (left) with 3 accordion items (Ownership, Collaboration, Nurturing Care)
- Eye examination photo (right) from Unsplash
- Accordion with +/- toggle, smooth height/opacity transitions
- Accessible buttons with aria-expanded
- Image: about/eye-exam.jpg (Unsplash, free license)
- Responsive: stacks vertically on mobile
