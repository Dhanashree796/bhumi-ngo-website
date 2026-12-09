export const homepage = {
  hero: {
    kicker: "ONE MOVEMENT",
    lines: ["One Movement", "Many Ways to", "Bring Change."],
    subhead: "One platform. Endless ways to give",
    body:
      "Whether you're a young changemaker with passion, a generous donor with purpose, or a corporate partner with scale, Bhumi is your platform to transform education and society.",
    stats: [
      { label: "I'm a Young Changemaker" },
      { value: "100K+", label: "VOLUNTEERS ENGAGED" },
      { label: "I'm an Individual Donor" },
      { value: "70K+", label: "CHILDREN REACHED EVERY YEAR" },
      { label: "Making a change since 2006" },
      { value: "10+", label: "YEARS OF IMPACT" },
    ],
    cta: {
      primary: { label: "Donate Now", href: "/donate" },
      secondary: { label: "Volunteer With Us", href: "/volunteer" },
    },
  },
  challenge: {
    kicker: "THE CHALLENGE",
    title: "Millions of Children Risk Being Left Behind",
    body:
      "Without urgent action today, an entire generation of India's most vulnerable children will grow up without the education, skills, or confidence to shape their own futures.",
    cards: [
      {
        title: "Opportunity Gaps at Home",
        body: "Low-income families lack learning materials, stable home environments, and the resources children need to thrive.",
         image: "/images/home/challenge/opportunity.jpg",
      },
      {
        title: "Broken Classrooms",
        body: "Dull classrooms, overstretched teachers, and outdated teaching methods limit what children can achieve.",
         image: "/images/home/challenge/classrooms.jpg",
      },
      {
        title: "Missing Infrastructure",
        body: "No science labs, libraries, or safe spaces prevent students from experiencing a complete education.",
         image: "/images/home/challenge/infrastructure.jpg",
      },
    ],
  },
  whatWeDo: {
    kicker: "WHAT WE DO",
    title: "Transforming Education & Society",
    cards: [
      {
        label: "Strong Foundations",
        title: "In Schools",
        body: "We work directly inside low-income schools to transform the learning experience from the ground up.",
         image: "/images/home/what-we-do/schools.jpg",
      },
      {
        label: "Holistic Growth",
        title: "Beyond Schools",
        body: "Education doesn't stop at the school gate. Our programs reach children in shelter homes and communities to build complete, well-rounded lives.",
         image: "/images/home/what-we-do/communities.jpg",
      },
      {
        label: "Become Changemakers",
        title: "For Tomorrow's Leadership",
        body: "The Bhumi Fellowship (2-year intensive) places passionate young leaders directly in schools to drive transformation from within. Youth clubs across cities power civic and social change at the grassroots.",
         image: "/images/home/what-we-do/leadership.jpg",
      },
    ],
  },
  impact: {
    title: "Every Number is a Story",
    body:
      "Behind every statistic is a child who discovered their potential, a volunteer who found their purpose, a school that was transformed.",
    stats: [
      { value: "70K+", label: "Children empowered every year", image: "/images/home/impact/children.jpg" },
      { value: "100K+", label: "Volunteers who chose to show up", image: "/images/home/impact/volunteers.jpg" },
      { value: "10+", label: "Cities where change is happening", image: "/images/home/impact/cities.jpg" },
    ],
  },
  humansOfBhumi: {
    kicker: "HUMANS OF BHUMI",
    title: "Change Has a Human Face",
    body:
      "This is what transformation actually looks like, not in data, but in people.",
    pullQuote:
      "Young people are often told they are the future. At Bhumi, they are already shaping it.",
    instagramLink: "https://www.instagram.com/humans.bhumi/",
    instagramLabel: "Humans of Bhumi",
    stories: [
      {
        name: "Ragavi",
        role: "College Student, Chennai",
        quote: "Volunteering with Bhumi taught me that education is not just about textbooks — it's about building confidence in every child.",
      },
      {
        name: "Vishnu Soman",
        role: "Software Engineer, Bengaluru",
        quote: "Every Saturday morning, I walk into a classroom knowing I can make a difference in a child's life.",
      },
      {
        name: "Aleena Mary",
        role: "Teacher, Kochi",
        quote: "Seeing children discover their potential through learning is the most rewarding experience.",
      },
      {
        name: "Priya",
        role: "Graphic Designer, Mumbai",
        quote: "Bhumi gave me a platform to contribute to something bigger than myself.",
      },
      {
        name: "Somesh G",
        role: "Engineering Student, Hyderabad",
        quote: "The energy and curiosity of these children inspire me every week.",
      },
    ],
  },
  donate: {
    title: "Be the Reason Someone Smiles.",
    body: "Join us in the journey to empower communities and change lives.",
    stat: { value: "0+", label: "Youth and Children reached" },
    cta: { label: "Donate Now", href: "/donate" },
    image: "/images/home/cta/smile.jpg",
  },
  join: {
    kicker: "JOIN THE MOVEMENT",
    title: "You Have the Power to Change a Life",
    body: "Take the first step towards making a difference. Join our community of volunteers and corporate partners today.",
    buttons: [
      { label: "Volunteer with Bhumi", href: "/volunteer", variant: "primary" },
      { label: "Explore CSR >", href: "/partner/csr", variant: "text" },
    ],
    image: "/images/home/cta/join-movement.jpg",
  },
  finalCta: {
    title: "You Have the Power to Change a Life",
    subtitle: "Every action counts. Every volunteer matters. Every child deserves a chance.",
    buttons: [
      { label: "Volunteer with Bhumi", href: "/volunteer", variant: "primary" },
      { label: "Explore CSR >", href: "/partner/csr", variant: "text" },
    ],
    image: "/images/home/cta/final-cta.svg",
  },
  contact: {
    phone: "(+91) 87544-13255",
    phoneHref: "tel:+918754413255",
    email: "[email protected]",
    emailHref: "mailto:contact@bhumi.ngo",
    address:
      "3/2, Karpaga Vinayagar Koil Street, Alandur, Chennai – 600016, India",
    addressHref:
      "https://www.google.com/maps/search/?api=1&query=Bhumi+3%2F2+Karpaga+Vinayagar+Koil+Street+Alandur+Chennai+600016",
  },
  social: [
    { label: "Linkedin", href: "https://in.linkedin.com/company/bhumiorg" },
    { label: "Instagram", href: "https://www.instagram.com/bhumiorg/?hl=en" },
    { label: "Facebook", href: "https://www.facebook.com/Bhumi.Org/" },
  ],
} as const;
