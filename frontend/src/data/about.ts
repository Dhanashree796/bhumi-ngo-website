export const about = {
  hero: {
    kicker: "ABOUT US",
    lines: ["Change Today…", "Change Tomorrow."],
    body:
      "Bhumi was founded on August 15, 2006 by a group of friends, who believed that every underprivileged child deserves quality education. Since then, Bhumi has transformed this conviction into a volunteering opportunity for India's youth, launching a snowball effect of nurturing talent on the path to an educated, poverty-free India.",
  },
  mission: {
    label: "OUR MISSION",
    statement:
      "To drive social change by fostering an environment where young adults and children learn, lead, and thrive.",
  },
  vision: {
    label: "OUR VISION",
    statement:
      "To help build a more influential, equal, and socially conscious society.",
  },
  values: {
    heading: "Together, we build lasting impact.",
    intro:
      "At Bhumi, we strive for meaningful change. Through volunteering, we aim to build a society that empowers every individual to reshape the conversation with their voices and stories.",
    subContext:
      "Among grassroots NGOs in India, Bhumi has a strong reputation for success. We are a leading NGO in India focusing:",
    values: [
      { name: "Ownership", description: "Taking responsibility for every action and outcome." },
      { name: "Collaboration", description: "Working together to amplify impact across communities." },
      { name: "Nurturing Care", description: "Caring for every child, volunteer, and community we serve." },
    ],
  },
  leadership: {
    heading: "Our leadership",
    members: [
      { name: "Ayyanar Elumalai", role: "Co-Founder & Board Member" },
      { name: "Bhargav Chandrababu", role: "Advisory Board Member" },
      { name: "Dr Prahalathan K", role: "Co-founder" },
      { name: "Ganapathy Krishnan H", role: "Board Member" },
      { name: "Lokesh Rekapalli", role: "Advisory Board Member" },
      { name: "Neha Shrivastava", role: "Director, Corporate Volunteering" },
      { name: "Vaishnavi Srinivasan", role: "Executive Director, Bhumi" },
      { name: "Vivek Agrawal", role: "Director, HR & Operations" },
    ],
  },
  bhumiCare: {
    heading: "Supporting the People Who Create Change",
    image: { src: "/images/about/bhumi-care.jpg", alt: "Indian children and young people learning around a laptop" },
    body:
      "At Bhumi, we believe that meaningful impact begins with the well-being of the people who make it possible. Bhumi Care is our commitment to nurturing the physical, emotional, and professional well-being of employees, volunteers, and children.",
    cta: { label: "Know more", href: "/about/bhumi-care" },
  },
  policies: {
    heading: "Our Policies",
    policies: [
      { label: "Terms of Service", href: "/about/terms-of-service#hero" },
      { label: "Frequently Asked Questions (FAQs)", href: "/about/faq#hero" },
      { label: "Privacy Policy", href: "/about/privacy-policy#hero" },
      { label: "Legal", href: "/about/legal#hero" },
    ],
  },
} as const;
