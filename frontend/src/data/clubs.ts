const JOTFORM_URL = "https://form.jotform.com/223522126387454";

export const clubs = {
  hero: {
    label: "Bhumi Clubs",
    heading: "Young People,",
    headingHighlight: "Taking Charge of Change.",
    subhead: "Many Ways to Make an Impact.",
    body:
      "Bhumi Clubs are youth-led volunteering groups built by young people who show up for change. Teach a child, clean up a street, create climate change awareness or upskill young people to make them job-ready. Wherever you start, you're joining a national movement led by young changemakers.",
    ctas: [
      { label: "Join a Bhumi Club Near you", href: JOTFORM_URL },
      { label: "Start Your Bhumi College Club", href: JOTFORM_URL },
    ],
  },
  stats: [
    { number: "9", label: "Cities", sublabel: "Across India" },
    { number: "0+", label: "Bhumi Clubs", sublabel: "" },
    { number: "100+", label: "Volunteers", sublabel: "" },
    { number: "20+", label: "Active College Clubs", sublabel: "" },
    { number: "10k+", label: "Youth Skilled", sublabel: "and Mentored" },
  ],
  programs: {
    kicker: "Empowering youth",
    items: [
      {
        id: "education",
        title: "Education",
        subtitle: "Foundational Literacy and Numeracy",
        subLabel: "Weekend Learning Programme",
        body:
          "Children participate in regular two-hour weekend sessions throughout the academic year, alongside short-term skill workshops. At Nakshatra, our annual celebration, they proudly showcase their talents.",
        cta: { label: "BECOME A BHUMI VOLUNTEER", href: JOTFORM_URL },
        image: "education",
      },
      {
        id: "skill-ed",
        title: "Skill-Ed",
        subtitle: "Virtual Skill Development",
        subLabel: "",
        body:
          "Skill-Ed is a virtual skill development programme for youth aged 18–24. Volunteers provide technical, non-technical, and soft-skills training through flexible sessions from 6:00 to 9:00 PM, helping participants become job-ready.",
        cta: { label: "SIGNUP", href: JOTFORM_URL },
        image: "skillEd",
      },
      {
        id: "eco-champs",
        title: "Eco-Champs & Young Scientist",
        subtitle: "Environmental Education",
        subLabel: "",
        body:
          "Young Scientists is a one-time, 1.5-hour climate awareness workshop for Classes 5–9 in schools and shelter homes. Eco-Champs is a year-long school mentorship programme for Classes 6–8, nurturing young environmental champions to make sustainable choices at school, home, and in their communities.",
        cta: null,
        image: "ecoChamps",
      },
      {
        id: "environment",
        title: "Environment",
        subtitle: "Bhumi Clubs",
        subLabel: "",
        body:
          "Bhumi Clubs drive hyperlocal action for environmental protection and preservation through cleanup drives in local parks, lakes, rivers, and beaches, alongside tree plantation drives and other green initiatives.",
        cta: { label: "REGISTER", href: "./volunteer" },
        cta2: { label: "JOIN BHUMI CLUBS", href: JOTFORM_URL },
        image: "environment",
      },
    ],
  },
  collegeClubs: {
    heading: "BHUMI COLLEGE CLUBS",
    subhead: "Build the movement for change in your college.",
    body:
      "Bhumi College Clubs turn student energy into structured leadership. These leaders aren't just organizing events — they're building the skills, networks, and confidence to lead beyond campus, backed by Bhumi's national ecosystem of mentorship, learning, and recognition.",
    benefits: [
      "Campus-based social impact campaigns and city-wide volunteer drives",
      "Internship and fellowship pathways",
      "Leading a Student Leadership Team on your own campus",
      "Competing for recognition at the Bhumi Campus Awards (BCA)",
    ],
    cta: {
      label: "START YOUR BHUMI COLLEGE CLUB",
      href: JOTFORM_URL,
    },
    postStats: [
      { number: "100+", label: "college partners", sublabel: "" },
      { number: "25", label: "active Bhumi College Clubs", sublabel: "" },
    ],
  },
  testimonial: {
    quote:
      "Young people are often told they are the future. At Bhumi, they are already shaping it.",
    heading: "Be the Reason",
    subhead: "Someone Smiles.",
    body: "Join us in the journey to empower communities and change lives.",
    stat: { number: "0+", label: "Youth and Children reached" },
    cta: { label: "Donate Now", href: "../donate" },
    cta2: { label: "JOIN THE MOVEMENT", href: JOTFORM_URL },
  },
  finalCta: {
    heading: "You Have the Power to Change a Life",
    cta: { label: "Volunteer with Bhumi", href: "./volunteer" },
    cta2: { label: "Explore CSR >", href: "../partner/csr" },
  },
} as const;
