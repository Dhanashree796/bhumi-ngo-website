# Image Inventory — bhumi.ngo

> Image URLs, dimensions, aspect ratios, and cropping are NOT exposed by markdown conversion. All values below are inferred from section context and must be verified against live page source (img/srcset, CSS background-image) in DevTools.

## Homepage (/)
| Section | Image(s) inferred | Placement | Notes |
|---|---|---|---|
| Hero | Hero illustration/photo (TBD) | Background or inline img behind headline | Verify object-fit, aspect ratio |
| The Challenge | 3 card images (TBD) | One per challenge card: Opportunity Gaps / Broken Classrooms / Missing Infrastructure | Likely square or 4:3 |
| What We Do | 3 card images/icons (TBD) | One per card: Strong Foundations / Holistic Growth / Become Changemakers | TBD |
| Every Number is a Story | None (stat text only) | — | TBD if background graphic |
| Humans of Bhumi | 5 portraits (TBD) | One per volunteer: Dharun Shankar, Shiv Shankar Banerjee, Vamshik Krishna, Naseeha, Anandhi | Likely circular or square headshots |
| Donate CTA | None or background graphic | — | TBD |
| Join the Movement | None | — | — |

## About Us (/about)
| Section | Image(s) inferred | Placement | Notes |
|---|---|---|---|
| Hero | Hero background/photo (TBD) | — | TBD |
| Our Leadership | 8 portraits (TBD) | Grid of leadership members | Ayyanar Elumalai, Bhargav Chandrababu, Dr Prahalathan K, Ganapathy Krishnan H, Lokesh Rekapalli, Neha Shrivastava, Vaishnavi Srinivasan, Vivek Agrawal |
| Bhumi Values | Value icons/graphics (TBD) | Ownership, Collaboration, Nurturing Care | TBD |
| Bhumi Care section | None | — | — |

## Volunteer (/volunteer)
| Section | Image(s) inferred | Placement | Notes |
|---|---|---|---|
| Hero | Volunteer photo (TBD) | Behind or beside headline | TBD |
| Why Choose us? | 5 reason illustrations (TBD) | One per numbered reason 01–05 | TBD |
| Testimonials | 6 portraits (TBD) | Ragavi, Vishnu Soman, Aleena Mary, Priya, Somesh G, Ghavyaa Jaisri MS | Likely circular headshots |

## Partner / CSR (/partner/csr)
| Section | Image(s) inferred | Placement | Notes |
|---|---|---|---|
| Hero | Partner/CSR photo (TBD) | Behind headline | TBD |
| Trusted orgs | Partner logo grid (TBD) | "Trusted by India's most responsible organisations" | Likely grayscale logo row |
| Volunteering formats | 6 format illustrations (TBD) | One per format 01–06 | TBD |

## Careers (/careers)
| Section | Image(s) inferred | Placement | Notes |
|---|---|---|---|
| Hero | Team/office photo (TBD) | Behind "Great Place to Work" headline | TBD |
| Internships | None | — | TBD |

## Contact Us (/contact)
| Section | Image(s) inferred | Placement | Notes |
|---|---|---|---|
| General Support | None | — | TBD |
| Regional Offices | None / map thumbnail | Chennai office | Google Maps link present, inline map TBD |

## Bhumi Care (/about/bhumi-care)
| Section | Image(s) inferred | Placement | Notes |
|---|---|---|---|
| Ethics Committee | None | — | TBD |
| Child Protection Policy | None | — | TBD |

## Verification (live DevTools)
1. Open each page, open DevTools → Elements
2. Find `` tags → record `src`, `srcset`, `width`, `height`, `alt`
3. Find `background-image` in computed styles → record URL
4. Measure rendered dimensions via Inspect element box model
5. Check `object-fit`, `border-radius`, `aspect-ratio` CSS
6. Check for lazy-loading (`loading="lazy"`) and responsive `srcset`
7. Note hero images that are CSS backgrounds vs inline ``
