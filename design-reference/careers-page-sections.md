# Careers Page — Section-by-Section Breakdown

## Source Reference
- **URL:** https://www.bhumi.ngo/join/careers
- **Last analyzed:** 2026-12-07

---

## Shared Chrome (Navbar + Footer)

### Navbar (top)
- Logo (top left)
- Nav links: About us, Volunteer, Clubs, WSTP, Partner, Careers (current), Careers, Blogs, Contact Us, DONATE NOW, Sign-up
- Desktop + Phone responsive variants

### Footer (bottom)
- Navigation: Home, Careers At Bhumi, Volunteer With Us, Corporates & Partnerships, Terms of Service, Privacy Policy, Legal, FAQ, Bhumi Care
- Social Connect: LinkedIn, Instagram, Facebook
- Contact: Phone (+91-87544-13255), Email (obfuscated), Address (Chennai)

---

## Section 1: Hero — Openings & Culture

- **Kicker (badge):** "A Certified Great Place to Work."
- **Heading:** "Change Today… Change Tomorrow." (h1, split across two lines)
- **Body:** "Working with Bhumi means feeling empowered to make a difference. Our culture empowers every individual to be his or her best. This has been instrumental in creating the impact we have created. Come, be a part of the team that strives to touch the hearts of our communities through carefully nurtured values."
- **CTA 1:** "Check Our Openings Now" → `https://bhumi.zohorecruit.in/jobs/Careers` (external)
- **CTA 2:** "Check Our Internship Opportunities" → `./careers#internships` (internal anchor)
- **Layout:** Text-only hero, no hero image

---

## Section 2: Champion the Mission — Workplace Culture

- **Heading:** "Champion the mission"
- **Three culture pillars (bulleted/key-value style):**
  1. **Flexible Work** — "At Bhumi, we understand the importance of flexibility in the workplace. We believe that work should fit around your life, not the other way around."
  2. **Collaboration and Teamwork** — "Collaboration is one of our values. We believe in the power of collective intelligence and work together to turn ideas into reality."
  3. **Employee Well-being** — "At Bhumi, the well-being of our employees is paramount. We are committed to fostering a workplace that supports physical, emotional, and mental health."
- **Diversity statement:** "We Are All About *Diversity, culture, respect, passion, and learning.*"
- **CTA:** "View Openings Now" → `https://bhumi.zohorecruit.in/jobs/Careers` (external)

---

## Section 3: Internships at Bhumi

- **Section heading:** "INTERNSHIPS AT BHUMI"
- **Sub-heading:** "Bhumi Internship"
- **Emphasis line:** "To New Perspectives"
- **Body paragraph 1:** "Interning at Bhumi will offer you fresh perspectives you never knew you needed. **Bhumi is operated by a stellar team of practitioners who can help you receive hands-on learning in your chosen field.**"
- **Body paragraph 2:** "Besides, an internship will help you understand how the non-profit ecosystem works and develop leadership abilities. **With Bhumi being a well-recognised organisation among reputed educational institutions and corporations,** an internship certificate from us will prove to be valuable on your resume."
- **Links:**
  - "Bhumi Internships" → `https://creatorapp.zohopublic.in/bhumivolunteering/internship/report-perma/Approved_Request/2d4MTD838P7VHZXf8OWdY1rH1AasRMeS2ZxkD74N5yQrFvSKg2fU5pMqY5sJJArJ142HRQudt7PfktWJpHsyE6P2sSZ2BmK2Z2ep` (external)
  - "Other Non-Profit Internships" → `https://volunteers.org/internship/` (external)
  - "Get Notified For New Roles" → `https://creatorapp.zohopublic.in/bhumivolunteering/internship/form-perma/Interns_Recruitment/nH6RdB1sxPverAUY6y1ZwRhJMVqrfm1FCdbJVmajf1O4PQMSTdrBf1zr0a8YCH6VdW8DyafxtZvpvzrDmnraBBfZp0hTCeGGbxk8` (external Zoho form)
- **Note (italic):** "We offer internships throughout the year. Interns are not provided any remuneration, food or accommodation. But, they will be equipped with professional skills and provided with a certificate upon successful completion of the internship."
- **Body paragraph 3:** "By fostering a bridge between academic excellence and real-world impact through purposeful initiatives at Bhumi, we're proud to have established partnerships with premier colleges across India, and internship opportunities."
- **Body paragraph 4:** "We offer internships meticulously designed to enhance academic learning and instill a sense of social responsibility in students."
- **Body paragraph 5:** "Together, we aim to nurture informed, inspired, and involved individuals ready to contribute positively to society and the global community."
- **Body paragraph 6:** "Are you ready to enrich your academic offerings with meaningful, real-world experiences? Connect with us to explore how we can collaborate to provide your students with internships that make a difference."
- **Contact:** "Contact us at **[email protected]** and let's embark on this journey together." (email obfuscated via Cloudflare)

---

## Content Hierarchy

```
H1: Change Today… Change Tomorrow.
  Kicker: A Certified Great Place to Work.
  P: Working with Bhumi means feeling empowered...
  Link: Check Our Openings Now → Zoho Recruit (external)
  Link: Check Our Internship Opportunities → ./careers#internships

H2: Champion the mission
  P (bold lead): Flexible Work — At Bhumi, we understand the importance of flexibility...
  P (bold lead): Collaboration and Teamwork — Collaboration is one of our values...
  P (bold lead): Employee Well-being — At Bhumi, the well-being of our employees is paramount...
  P: We Are All About Diversity, culture, respect, passion, and learning.
  Link: View Openings Now → Zoho Recruit (external)

H2: INTERNSHIPS AT BHUMI
  H3: Bhumi Internship
  P (italic): To New Perspectives
  P: Interning at Bhumi will offer you fresh perspectives...
  P: Besides, an internship will help you understand...
  Link: Bhumi Internships → Zoho Creator (external)
  Link: Other Non-Profit Internships → volunteers.org (external)
  Link: Get Notified For New Roles → Zoho Creator form (external)
  P (italic note): We offer internships throughout the year...
  P: By fostering a bridge between academic excellence...
  P: We offer internships meticulously designed...
  P: Together, we aim to nurture...
  P: Are you ready to enrich your academic offerings...
  P: Contact us at [email protected]...
```

---

## Technical Notes for Implementation

- **Page type:** Marketing + external links page
- **No images, no videos, no job listing grid, no role cards**
- **No embedded application form** — all applications go to external Zoho Recruit / Zoho Creator
- **Numbered/bulleted lists** are minimal; primarily paragraphs and links
- **Bold emphasis** on key terms and section headers within body text
- **Cloudflare email obfuscation** — `/cdn-cgi/l/email-protection`
- **External links open in new tab** (target="_blank")
- Reuse existing `Navbar` and `Footer` components
- No new packages needed; fits existing Next.js App Router + Tailwind setup
