export const contact = {
  hero: {
    heading: "Reach out.",
    subHeading: "We are here always..",
  },
  generalSupport: {
    heading: "General Support",
    contacts: [
      {
        label: "Our Mail",
        type: "email",
        value: "contact@bhumi.ngo",
        href: "mailto:contact@bhumi.ngo",
      },
      {
        label: "Our Contact",
        type: "phone",
        value: "+91 87544-13255",
        href: "tel:+918754413255",
      },
      {
        label: "Our Address",
        type: "address",
        value:
          "3/2, Karpaga Vinayagar Koil Street, Alandur, Chennai – 600016, India",
        href:
          "https://www.google.com/maps/search/?api=1&query=Bhumi+3%2F2+Karpaga+Vinayagar+Koil+Street+Alandur+Chennai+600016",
      },
    ],
  },
  cta: {
    kicker: "Ready To Bring The Change?",
    heading: "Let's get to work.",
    buttonLabel: "Contact Us Now",
    mailto: "contact@bhumi.ngo",
    mailtoUrl:
      "https://mail.google.com/mail/u/0/?fs=1&to=contact@bhumi.ngo&tf=cm",
  },
  childProtection: {
    heading: "Child Protection Code Of Conduct",
    subHeading: "Child Protection Code Of Conduct For Children of India",
    body:
      "If you come across any violation of a childs life, contact Bhumi's Child Protection Committee via",
    contacts: [
      {
        label: "Our Mail",
        type: "email",
        value: "contact@bhumi.ngo",
        href: "mailto:contact@bhumi.ngo",
      },
      {
        label: "Our Contact",
        type: "phone",
        value: "87544-13255",
        href: "tel:+918754413255",
      },
    ],
    knowMoreLabel: "Know More",
    knowMoreHref: "/about/bhumi-care#hero",
  },
  regionalOffices: {
    heading: "Our Regional Offices",
    offices: [
      {
        name: "Chennai Office",
        address:
          "3/2, Karpaga Vinayagar Koil Street, Alandur, Chennai – 600016, India",
        faqLabel: "Have Questions? Check our FAQs",
        faqHref: "/about/faq",
      },
    ],
  },
} as const;
