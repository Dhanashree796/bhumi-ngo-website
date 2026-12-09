# Homepage Visual Audit Report

## Reference: https://www.bhumi.ngo/
## Local: http://localhost:3000/

---

## Executive Summary

The local implementation covers all 11 required sections but has **critical ordering and duplication issues** that must be fixed before visual refinements. The reference section order is:

> Hero → The Challenge → What We Do → Every Number Is a Story → Humans of Bhumi → Be the Reason Someone Smiles → Join the Movement → Footer

The local order is:

> Hero → Impact Statistics → The Challenge → What We Do → Every Number Is a Story → Humans of Bhumi → Smile CTA → Join Movement → Final CTA → Footer

**Critical issues:** Impact Statistics is a duplicate of "Every Number Is a Story" (wrong position), and Final CTA is an extra section not present in the reference.

---

## Section-by-Section Audit

### 1. Navbar

| Aspect | Status | Notes |
|--------|--------|-------|
| Link order | MATCHES | About us, Volunteer, Clubs, WSTP, Partner, Careers, Blogs, Contact Us, DONATE NOW, Sign-up |
| Logo position | MATCHES | Left-aligned |
| Sticky behavior | PARTIAL | Implemented but needs visual verification |
| Mobile hamburger | MATCHES | Implemented with Framer Motion |
| Secondary links | MISSING | Reference has "Careers At Bhumi, Volunteer With Us, Corporates & Partnerships, Terms of Service, Privacy Policy, Legal, FAQ, Bhumi Care" in footer area |

**Fix needed:** Add secondary links to footer "Other Links" column (already done in footer but verify visibility).

---

### 2. Hero

| Aspect | Status | Notes |
|--------|--------|-------|
| Heading lines | MATCHES | "One Movement" / "Many Ways to" / "Bring Change." |
| Subhead | MATCHES | "One platform. Endless ways to give" |
| Body text | MATCHES | Full body copied from reference |
| Stat chips | PARTIAL | Values render but visual layout (inline row with mixed label/value) needs CSS verification |
| CTA buttons | MATCHES | Donate Now + Volunteer With Us |
| Background image | MATCHES | Local SVG placeholder used |
| Height | PARTIAL | min-h-[90vh] vs reference TBD |
| Animation | MATCHES | Framer Motion staggered heading lines |

**Fix needed:** Verify stat chip visual layout (labels and values not concatenated).

---

### 3. Impact Statistics (DUPLICATE - REMOVE)

| Aspect | Status | Notes |
|--------|--------|-------|
| Section | EXTRA/DUPLICATE | This is "Every Number Is a Story" content placed in wrong position (before Challenge) |
| Content | MATCHES | 70K+, 100K+, 10+ stats |

**Fix needed:** **REMOVE** this component entirely. It duplicates ImpactStoriesSection which is placed correctly after What We Do.

---

### 4. The Challenge

| Aspect | Status | Notes |
|--------|--------|-------|
| Kicker | MATCHES | "THE CHALLENGE" |
| Heading | MATCHES | "Millions of Children Risk Being Left Behind" |
| Body text | DIFFERS | Local: "Vulnerable children across India..." Reference: "Without urgent action today, an entire generation of India's most vulnerable children will grow up without the education, skills, or confidence to shape their own futures." |
| Cards (3) | MATCHES | Opportunity Gaps at Home, Broken Classrooms, Missing Infrastructure |
| Card images | MATCHES | Local SVG placeholders |
| Card layout | PARTIAL | 3-col grid → 1-col mobile |
| Hover effects | PARTIAL | ImageCard has hoverLift |

**Fix needed:** Update body text to match reference.

---

### 5. What We Do

| Aspect | Status | Notes |
|--------|--------|-------|
| Kicker | MATCHES | "WHAT WE DO" |
| Heading | MATCHES | "Transforming Education & Society" |
| Cards (3) | MATCHES | Strong Foundations/In Schools, Holistic Growth/Beyond Schools, Become Changemakers/For Tomorrow's Leadership |
| Card labels | MATCHES | Label above title |
| Card body text | DIFFERS | Local text slightly differs from reference |
| Card images | MATCHES | Local SVG placeholders |

**Fix needed:** Update card body texts to match reference:
- In Schools: "We work directly inside low-income schools to transform the learning experience from the ground up."
- Beyond Schools: "Education doesn't stop at the school gate. Our programs reach children in shelter homes and communities to build complete, well-rounded lives."
- For Tomorrow's Leadership: "The Bhumi Fellowship (2-year intensive) places passionate young leaders directly in schools to drive transformation from within. Youth clubs across cities power civic and social change at the grassroots."

---

### 6. Every Number Is a Story (ImpactStoriesSection)

| Aspect | Status | Notes |
|--------|--------|-------|
| Heading | MATCHES | "Every Number is a Story" |
| Body | MATCHES | "Behind every statistic is a child..." |
| Stats (3) | MATCHES | 70K+, 100K+, 10+ |
| Images | MATCHES | Local SVG placeholders |
| Layout | PARTIAL | Centered heading, 3-col grid |

**Fix needed:** None for content. Verify positioning after reordering.

---

### 7. Humans of Bhumi

| Aspect | Status | Notes |
|--------|--------|-------|
| Kicker | MATCHES | "HUMANS OF BHUMI" |
| Heading | MATCHES | "Change Has a Human Face" |
| Body | MATCHES | "This is what transformation actually looks like..." |
| Pull quote | WRONG POSITION | Local: before stories. Reference: after stories, before Instagram link |
| Stories (5) | MATCHES | Ragavi, Vishnu Soman, Aleena Mary, Priya, Somesh G |
| Portrait images | MATCHES | Local SVG placeholders |
| Carousel | MATCHES | Swiper.js with Navigation + Pagination |
| Instagram link | MATCHES | Humans of Bhumi → instagram.com/humans.bhumi/ |

**Fix needed:** Move pull quote block to after the Swiper carousel, before the Instagram CTA.

---

### 8. Be the Reason Someone Smiles (SmileCTASection)

| Aspect | Status | Notes |
|--------|--------|-------|
| Heading | MATCHES | "Be the Reason Someone Smiles." |
| Body | MATCHES | "Join us in the journey to empower communities and change lives." |
| Stat | MATCHES | "0+ Youth and Children reached" |
| CTA button | MATCHES | "Donate Now" → /donate |
| Image | MATCHES | Local SVG placeholder |
| Layout | PARTIAL | Text left, image right (desktop) |

**Fix needed:** None for content. Verify positioning after reordering.

---

### 9. Join the Movement (JoinMovementSection)

| Aspect | Status | Notes |
|--------|--------|-------|
| Kicker | MATCHES | "JOIN THE MOVEMENT" |
| Heading | MATCHES | "You Have the Power to Change a Life" |
| Body | ADDED | Local has body text not in reference (acceptable enhancement) |
| Buttons (2) | MATCHES | Volunteer with Bhumi, Explore CSR > |
| Image | MATCHES | Local SVG placeholder |

**Fix needed:** None for content. Verify positioning after reordering.

---

### 10. Final CTA (FinalCTASection - EXTRA - REMOVE)

| Aspect | Status | Notes |
|--------|--------|-------|
| Section | EXTRA | Not present in reference website |
| Content | N/A | Duplicate of Join Movement CTAs |

**Fix needed:** **REMOVE** this component entirely. Reference goes from Join the Movement directly to Footer.

---

### 11. Footer

| Aspect | Status | Notes |
|--------|--------|-------|
| Logo | MATCHES | Left-aligned |
| Newsletter signup | MATCHES | Top section |
| Navigation column | MATCHES | Home, About, Volunteer, CSR |
| Other Links column | MATCHES | 8 secondary links |
| Social Connect column | MATCHES | LinkedIn, Instagram, Facebook |
| Contact us column | MATCHES | Phone, email, address |
| Dividers | MATCHES | Border separators |
| Link spacing | FIXED | Previously concatenated, now properly spaced |

**Fix needed:** Verify "Other Links" includes all secondary links from reference (Careers At Bhumi, Volunteer With Us, Corporates & Partnerships, Terms of Service, Privacy Policy, Legal, FAQ, Bhumi Care).

---

## Summary of Fixes Required

1. **REMOVE** ImpactStatistics component (duplicate of ImpactStoriesSection, wrong position)
2. **REMOVE** FinalCTASection component (not in reference)
3. **REORDER** page.tsx sections to match reference order
4. **UPDATE** Challenge body text to match reference
5. **UPDATE** What We Do card body texts to match reference
6. **MOVE** Humans of Bhumi pull quote to after carousel

---

## Components to Modify

| File | Action |
|------|--------|
| `frontend/app/page.tsx` | Remove ImpactStatistics and FinalCTASection imports; reorder sections |
| `frontend/src/components/home/ImpactStatistics.tsx` | Delete file |
| `frontend/src/components/home/FinalCTASection.tsx` | Delete file |
| `frontend/src/data/homepage.ts` | Update challenge body, whatWeDo card bodies, humansOfBhumi stories structure |
| `frontend/src/components/home/HumansOfBhumiSection.tsx` | Move pull quote below carousel |

---

## Components NOT to Modify

- Navbar, HeroSection, ImpactStoriesSection, ChallengeSection, WhatWeDoSection, SmileCTASection, JoinMovementSection, Footer (content is correct; only data/ordering changes needed)
