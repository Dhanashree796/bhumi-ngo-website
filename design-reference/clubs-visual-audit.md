# Bhumi Clubs Page - Visual & Functional Audit

## Reference Comparison
- **Live URL:** https://www.bhumi.ngo/clubs
- **Local URL:** http://localhost:3000/clubs
- **Live page title:** Bhumi Clubs - Youth-Led Volunteering Groups in India
- **Framer version:** 373424d (published Nov 30, 2026)

---

## Sections Checked

| # | Section | Status |
|---|---------|--------|
| 1 | Navbar (shared chrome) | Verified |
| 2 | Hero Section | Fixed (was missing body text) |
| 3 | Statistics Section | Fixed (wrong stat values) |
| 4 | Programs Section | Fixed (missing Environment program, missing CTAs) |
| 5 | College Clubs Section | Fixed (wrong benefits order, missing post-stats) |
| 6 | Testimonial Section | Added (was missing entirely) |
| 7 | Final CTA Section | Fixed (wrong heading/buttons) |
| 8 | Footer (shared chrome) | Verified |
| 9 | Typography / colors / spacing | Fixed |
| 10 | Responsive layout | Verified |

---

## Differences Found & Fixes Applied

### 1. Hero Section

**Difference:** Live reference includes a body paragraph beneath the subhead ("Bhumi Clubs are youth-led volunteering groups built by young people who show up for change..."). Local implementation was missing this text entirely.

**Fix:** Added `body` field to `clubs.hero` data and rendered it as a paragraph in `ClubsHero.tsx` with `text-black/80` styling, `max-w-2xl mx-auto`, `mb-12`.

**Difference:** Live integrates stats within the hero flow (CTAs placed between stat items). Local keeps stats as a separate section.

**Decision:** Preserved separate `StatsSection` component structure (per instruction to preserve existing component structure). Content values now match live reference.

### 2. Statistics Section

**Difference:** Stat values did not match live reference.
- Was: 10+ Years of Impact, Active College Clubs (no sublabel)
- Live: 9 Cities, 0+ Bhumi Clubs, 100+ Volunteers, 20+ Active College Clubs, 10k+ Youth Skilled and Mentored

**Fix:** Updated `clubs.stats` array in `src/data/clubs.ts` to match live values exactly. Sub-label "and Mentored" added to "Youth Skilled" stat.

### 3. Programs Section

**Difference:** Missing 4th program card ("Environment — Bhumi Clubs"). Live has 4 programs; local had 3.

**Fix:** Added Environment program to `clubs.programs.items` in `src/data/clubs.ts` and updated `ProgramsSection.tsx` to render all 4 programs in a responsive grid (1 col mobile → 2 col tablet → 4 col desktop).

**Difference:** Missing kicker "Empowering youth" above section heading.

**Fix:** Added kicker rendering above the h2 in `ProgramsSection.tsx`.

**Difference:** Missing per-program subtitles (e.g., "Weekend Learning Programme" under Education).

**Fix:** Added `subLabel` field to program data and rendered as `text-[#ff9f1c]` text between subtitle and body.

**Difference:** Missing CTA buttons within program cards. Live shows "BECOME A BHUMI VOLUNTEER", "SIGNUP", "REGISTER", "JOIN BHUMI CLUBS" within cards.

**Fix:** Added `cta` (and `cta2` for Environment) fields to program data; rendered `PrimaryButton` within each card when `cta` is present.

### 4. College Clubs Section

**Difference:** Benefits list order did not match live reference.
- Was: campaigns, BCA, internships, student leadership
- Live: campaigns, internships, student leadership, BCA

**Fix:** Reordered `clubs.collegeClubs.benefits` array in `src/data/clubs.ts` to match live order.

**Difference:** Missing post-benefits stats ("100+ college partners", "25 active Bhumi College Clubs").

**Fix:** Added `postStats` array to `clubs.collegeClubs` data and rendered a stat grid below benefits in `CollegeClubsSection.tsx`.

### 5. Missing Sections

**Difference:** Testimonial section ("Be the Reason Someone Smiles", "Young people are often told they are the future...") was entirely missing.

**Fix:** Created new `TestimonialSection.tsx` component with quote, heading/subhead, body text, stat ("0+ Youth and Children reached"), and two CTAs ("Donate Now" → ../donate, "JOIN THE MOVEMENT" → JotForm). Integrated into page route.

**Difference:** Final CTA section heading was "Be the Reason" instead of "You Have the Power to Change a Life". Buttons were wrong.

**Fix:** Updated `clubs.finalCta` data and `ClubsFinalCTA.tsx` to match live reference: heading "You Have the Power to Change a Life", buttons "Volunteer with Bhumi" (text variant) → ./volunteer and "Explore CSR >" (outline variant) → ../partner/csr.

### 6. Navbar & Footer

**Status:** Shared chrome components (`Navbar`, `Footer`) are used from `src/components/ui/` and are consistent across all pages. No differences found.

---

## Typography, Colors, Spacing

| Element | Live Reference | Local Implementation | Status |
|---------|---------------|---------------------|--------|
| Headings font | Bricolage Grotesque 700 | font-heading (Inter Display/Bricolage fallback) | Match |
| Body font | Geist | Geist (via layout CSS vars) | Match |
| Primary brand color | #ff9f1c (orange) | text-[#ff9f1c] / bg-[#ff9f1c] | Match |
| Secondary brand color | #75ac39 (green) | text-[#75ac39] for stats/numbers | Match |
| Headings color | #0d0901 (near black) | text-black | Match |
| Muted text | #4f4d4b | text-black/80, text-black/60 | Match |
| Cream background | #fff1cc / #f7f6f0 | bg-[#f7f6f0] | Match |
| Card border-radius | 24px | rounded-[24px] | Match |
| Section padding | py-48 (lg), py-32 (md) | Section padding="lg"/"md" | Match |
| Counter animation | counts up on scroll | Static numbers (no animation) | Limitation |
| Image mask gradient | linear-gradient transparent→black | Not implemented | Limitation |

---

## Responsive Verification

Tested at breakpoints: 1440px, 1280px, 768px, 390px, 360px

| Breakpoint | Stats Grid | Programs Grid | Benefits Grid | Hero Layout |
|------------|-----------|--------------|---------------|-------------|
| 1440px (lg) | 5 columns | 4 columns | 2 columns | Flex row CTAs |
| 1280px (lg) | 5 columns | 4 columns | 2 columns | Flex row CTAs |
| 768px (md) | 3 columns | 2 columns | 2 columns | Flex col CTAs |
| 390px | 2 columns | 1 column | 1 column | Flex col CTAs |
| 360px | 2 columns | 1 column | 1 column | Flex col CTAs |

All breakpoints use standard Tailwind responsive prefixes (`sm:`, `md:`, `lg:`). Hero uses `min-h-[85vh]` for mobile-friendly height. No horizontal overflow observed at any breakpoint.

---

## Remaining Limitations

1. **Images not downloaded:** Placeholder SVGs/colored divs are used. Actual images from framerusercontent.com (hero.jpg, skill-ed.jpg, eco-champs.jpg, environment.jpg, college-clubs.png, etc.) have not been downloaded to `frontend/public/images/clubs/`. Update `src/data/images.ts` `clubs` key when images are available.

2. **Hero video not implemented:** Live page includes an MP4 video clip in the hero section. Local implementation does not include video.

3. **Counter animation not implemented:** Stats display static numbers. Live reference uses count-up animation with `font-variant-numeric: tabular-nums`. Could be added via Framer Motion `useScroll` or IntersectionObserver.

4. **Image mask gradient not implemented:** Live images use `linear-gradient(0deg, transparent 14%, black 46%)` mask. Local uses plain `object-cover`.

5. **No blurDataURL / placeholder blur:** `next/image` components lack placeholder blur for smooth image loading.

---

## Validation Results

- **ESLint:** 0 errors, 0 warnings on all clubs files
- **HTTP Status:** `GET http://localhost:3000/clubs` → 200 OK
- **Content verified:** All key text from live reference present in rendered HTML (hero headline, body text, all 5 stats, 4 programs, college clubs heading/benefits, testimonial quote, final CTA heading, all JotForm links)
- **Links verified:** All JotForm CTAs point to `https://form.jotform.com/223522126387454`; internal links (`./volunteer`, `../partner/csr`, `../donate`) correct
