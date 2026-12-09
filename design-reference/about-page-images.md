# About Us Page Image Inventory — bhumi.ngo

> Image URLs, dimensions, aspect ratios, and cropping are NOT exposed by markdown conversion. All values below are inferred from section context and must be verified against live page source (img/srcset, CSS background-image) in DevTools.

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

## Section 3 — Our Mission

| Attribute | Value | Status |
|-----------|-------|--------|
| Image | None exposed | Verified (text-only section) |

---

## Section 4 — Our Vision

| Attribute | Value | Status |
|-----------|-------|--------|
| Image | None exposed | Verified (text-only section) |

---

## Section 5 — Bhumi Values

| Attribute | Value | Status |
|-----------|-------|--------|
| Images | Value icons/graphics (3) | TBD |
| Placement | One per value (Ownership, Collaboration, Nurturing Care) | Assumed |
| Aspect ratio | TBD | Not measurable |
| Alt text | TBD | Not measurable |

---

## Section 6 — Our Leadership

| Attribute | Value | Status |
|-----------|-------|--------|
| Images | 8 leadership portraits | TBD |
| Placement | One per leadership member card | Assumed |
| Aspect ratio | Likely square or circular headshots | TBD |
| Alt text | TBD | Not measurable |

**Leadership portrait inventory:**

| # | Name | Role | Portrait TBD |
|---|------|------|-------------|
| 1 | Ayyanar Elumalai | Co-Founder & Board Member | TBD |
| 2 | Bhargav Chandrababu | Advisory Board Member | TBD |
| 3 | Dr Prahalathan K | Co-founder | TBD |
| 4 | Ganapathy Krishnan H | Board Member | TBD |
| 5 | Lokesh Rekapalli | Advisory Board Member | TBD |
| 6 | Neha Shrivastava | Director, Corporate Volunteering | TBD |
| 7 | Vaishnavi Srinivasan | Executive Director, Bhumi | TBD |
| 8 | Vivek Agrawal | Director, HR & Operations | TBD |

---

## Section 7 — Bhumi Care

| Attribute | Value | Status |
|-----------|-------|--------|
| Image | None exposed | Verified (text-only section) |

---

## Section 8 — Our Policies

| Attribute | Value | Status |
|-----------|-------|--------|
| Image | None exposed | Verified (text-only section) |

---

## Section 9 — Footer

| Attribute | Value | Status |
|-----------|-------|--------|
| Logo | Bhumi logo | Verified (placeholder-logo.svg used locally) |

---

## Verification Checklist (Live DevTools)

1. Open https://www.bhumi.ngo/about in Chrome/Edge DevTools
2. Find `` tags → record `src`, `srcset`, `width`, `height`, `alt`, `loading`
3. Find `background-image` in computed styles → record URL
4. Measure rendered dimensions via Inspect element box model
5. Check `object-fit`, `border-radius`, `aspect-ratio` CSS
6. Check for lazy-loading (`loading="lazy"`) and responsive `srcset`
7. Note hero images that are CSS backgrounds vs inline ``
