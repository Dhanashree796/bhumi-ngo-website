# Design System — bhumi.ngo

> Draft design tokens extracted from live content inspection. All color, font, spacing, and component values are TBD pending live browser DevTools inspection. Do not treat these as final values.

## Layout & spacing
- **Container max-width:** TBD (verify via DevTools)
- **Section vertical padding:** TBD
- **Section vertical rhythm:** TBD
- **Navbar height:** TBD
- **Logo position/size:** TBD (left-aligned, presumed)
- **Nav item spacing:** TBD
- **Grid columns:** 3-col (challenge cards, what-we-do, stats); leadership grid (TBD cols)
- **Breakpoints:** TBD (desktop/tablet/mobile not measurable)

## Colors (TBD — verify with DevTools)
- **Primary background:** TBD (likely white)
- **Secondary background / section alt:** TBD
- **Primary text:** TBD
- **Secondary / muted text:** TBD
- **Accent / brand color:** TBD (buttons, links, kickers)
- **CTA button fill:** TBD (DONATE NOW)
- **CTA button outline:** TBD
- **Hover states:** TBD
- **Card background:** TBD
- **Card border/shadow:** TBD

## Typography (TBD — verify with DevTools)
- **Font family (headings):** TBD
- **Font family (body):** TBD
- **H1 size / weight / line-height:** TBD
- **H2 size / weight / line-height:** TBD
- **Section kicker (all-caps):** TBD size, weight, letter-spacing, text-transform uppercase
- **Body size / weight / line-height:** TBD
- **Stat number size / weight:** TBD
- **Caption / label size:** TBD
- **Link color & underline:** TBD
- **Button text size / weight:** TBD

## Components (TBD — verify with DevTools)
### Buttons
- Primary (filled): DONATE NOW, Donate Now, Sign Up to Volunteer, Check Our Openings Now, Contact Us Now
- Secondary (outlined/text): Volunteer with Bhumi, Explore CSR >, Begin a Conversation, View Openings Now, Check Our Internship Opportunities
- **Hover state:** TBD
- **Transition duration/easing:** TBD
- **Border radius:** TBD
- **Padding:** TBD

### Cards
- Challenge cards (3): title + body, image TBC
- What-we-do cards (3): label + title + body, image TBC
- Stat cards (3): big number + label
- Reason cards (01–05 on Volunteer): number + title + body
- Why-partner cards (1–5 on Partner): number + title + body
- **Border radius:** TBD
- **Shadow:** TBD
- **Hover lift/scale:** TBD

### Images
- Hero image/background: TBD dimensions, positioning, cropping
- Card images: TBD aspect ratios, border radii
- Leadership portraits: TBD circular/square, size
- Testimonial portraits: TBD circular/square, size
- Partner org logos: TBD grid, grayscale/color

### Navigation
- Navbar: sticky/fixed TBD, height TBD, logo left TBD
- Mobile menu: TBD (hamburger likely)
- Active state: TBD

### Scroll & motion
- Scroll animations (reveal on scroll): TBD
- Sticky elements: TBD
- Page transitions: TBD

### Footer
- Structure: social links | contact (phone, email, address) | secondary nav links
- Background color: TBD
- Link hover: TBD

## Verification checklist (live DevTools)
1. Open https://www.bhumi.ngo/ in Chrome/Edge DevTools
2. Inspect navbar → height, logo, nav gap, sticky behavior
3. Inspect root element → font-family, base font-size, line-height, colors
4. Inspect each section → padding, max-width, background
5. Inspect buttons → padding, border-radius, bg, hover, transition
6. Inspect cards → grid gap, border-radius, shadow, image object-fit
7. Toggle device toolbar → breakpoint values, stacked vs grid at tablet/mobile
8. Capture colors via color picker; record as hex/HSL
9. Record computed font sizes & line heights for all heading levels
