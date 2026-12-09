# Volunteer Page Image Inventory — bhumi.ngo

> Image URLs, dimensions, aspect ratios, and cropping are NOT fully exposed by markdown conversion. All values below are inferred from section context and verified against live page HTML where available. TBD values must be verified against live page source (img/srcset, CSS background-image) in DevTools.

---

## Section 1 — Navbar

| Attribute | Value | Status |
|-----------|-------|--------|
| Logo | Bhumi logo | Verified |
| Logo image dimensions | 1080 x 1080 | Verified (from HTML) |
| Logo image URL | framerusercontent.com/images/... (src truncated in HTML) | Partial |
| Placement | Left-aligned | Assumed |
| Alt text | TBD | Not measurable |

---

## Section 2 — Hero

| Attribute | Value | Status |
|-----------|-------|--------|
| Image | TBD (hero background/photo) | Not measurable |
| Placement | Background or inline img behind headline | TBD |
| Aspect ratio | TBD | Not measurable |
| Object-fit | TBD | Not measurable |
| Alt text | TBD | Not measurable |

---

## Section 3 — Why Volunteer With Us

| Attribute | Value | Status |
|-----------|-------|--------|
| Image | None exposed | Verified (text-only section per markdown) |

---

## Section 4 — Why Choose Us?

| Attribute | Value | Status |
|-----------|-------|--------|
| Images | None exposed | Verified (text-only section per markdown) |

---

## Section 5 — Volunteer Journey / Application Process

| Attribute | Value | Status |
|-----------|-------|--------|
| Images | None exposed | Verified (text-only section per markdown) |

---

## Section 6 — Volunteer Stories & Testimonials

| Attribute | Value | Status |
|-----------|-------|--------|
| Images | 6 testimonial portraits | TBD |
| Placement | One per testimonial card | Assumed |
| Aspect ratio | Likely square or circular headshots | TBD |
| Alt text | TBD | Not measurable |

### Verified testimonial image (from HTML inspection)
| Attribute | Value | Status |
|-----------|-------|--------|
| Image dimensions | 8192 x 5464 | Verified (from HTML) |
| Image srcset | https://framerusercontent.com/images/MArU2E62v8QwwlnX0c2q2qiniSw.jpg (multiple resolutions) | Verified (from HTML) |
| Border radius | 12px | Verified (from HTML) |
| Layout | Horizontal slider/carousel with 24px gap | Verified (from HTML) |

### Testimonial portrait inventory (TBD URLs)
| # | Name | Role | Portrait TBD |
|---|------|------|-------------|
| 1 | Ragavi | Volunteer, Bhumi | TBD |
| 2 | Vishnu Soman | Volunteer, Bhumi | TBD |
| 3 | Aleena Mary | Volunteer, Bhumi | TBD |
| 4 | Priya | Volunteer, Bhumi | TBD |
| 5 | Somesh G | Volunteer, Bhumi | TBD |
| 6 | Ghavyaa Jaisri MS | Volunteer, Bhumi | TBD |

---

## Section 7 — Final CTA

| Attribute | Value | Status |
|-----------|-------|--------|
| Image | None exposed | Verified (text-only section per markdown) |

---

## Section 8 — Footer

| Attribute | Value | Status |
|-----------|-------|--------|
| Logo | Bhumi logo | Verified |
| Logo image | placeholder-logo.svg used locally | Assumed |

---

## Meta / Social Images

| Attribute | Value | Status |
|-----------|-------|--------|
| og:image | https://framerusercontent.com/assets/YFJ6tqyfjZ4Qrll2e7YAioL6Ws.jpg | Verified |
| twitter:image | https://framerusercontent.com/assets/YFJ6tqyfjZ4Qrll2e7YAioL6Ws.jpg | Verified |

---

## Favicon

| Media Condition | URL | Status |
|----------------|-----|--------|
| prefers-color-scheme: light | https://framerusercontent.com/images/2im5zDVmNgSg8WlPIjGPvCWvH4.png | Verified |
| prefers-color-scheme: dark | https://framerusercontent.com/images/2im5zDVmNgSg8WlPIjGPvCWvH4.png | Verified |

---

## CTA / Embedded Form

| Attribute | Value | Status |
|-----------|-------|--------|
| JotForm iframe | https://form.jotform.com/223522126387454 | Verified (from HTML) |
| JotForm title | "Volunteer Registration v7" | Verified |
| JotForm iframe dimensions | min-width:100%, max-width:100%, height:951px | Verified |
| JotForm border | none | Verified |

---

## Verification Checklist (Live DevTools)

1. Open https://www.bhumi.ngo/join/volunteer in Chrome/Edge DevTools
2. Find `` tags → record `src`, `srcset`, `width`, `height`, `alt`, `loading`
3. Find `background-image` in computed styles → record URL
4. Measure rendered dimensions via Inspect element box model
5. Check `object-fit`, `border-radius`, `aspect-ratio` CSS
6. Check for lazy-loading (`loading="lazy"`) and responsive `srcset`
7. Note hero images that are CSS backgrounds vs inline ``
8. Record testimonial portrait URLs and dimensions
