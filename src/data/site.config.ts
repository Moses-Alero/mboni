// ---------------------------------------------------------------------------
// Central site configuration — single source of truth for all SEO & content
// Update this file to keep everything consistent across the site.
// ---------------------------------------------------------------------------

export const SITE = {
  title: "Mikiel Bonnici",
  url: "https://mikielbonnici.com",
  language: "en",
  locale: "en_US",
};

// ---------------------------------------------------------------------------
// Person data — drives JSON-LD structured data and all page content
// ---------------------------------------------------------------------------
export const PERSON = {
  name: "Mikiel Bonnici",
  givenName: "Mikiel",
  familyName: "Bonnici",
  jobTitle: "Captain Pilot",
  employer: "American Airlines",
  nationality: "Maltese-American",
  birthDate: "1962-01-20",
  birthPlace: "Valletta, Malta",
  residence: "Miami, Florida",
  formerResidence: "Chicago, Illinois",
  maritalStatus: "Widowed",

  education: [
    {
      degree: "Bachelor of Science (BSc)",
      institution: "L-Università ta' Malta (University of Malta)",
      location: "Malta",
    },
    {
      certification: "Aviation Certification",
      institution: "Phoenix East Aviation (PEA)",
      location: "Daytona Beach, Florida, USA",
    },
  ],

  career: {
    startYear: 1991,
    employer: "American Airlines",
    currentPosition: "Captain",
    previousPosition: "First Officer",
    flightHours: 25000,
    keyMilestone: "Promoted from First Officer to Captain Pilot",
  },

  family: {
    children: [{ name: "Stacey Bonnici", age: 36, relationship: "Daughter" }],
    grandchildren: [
      { name: "Joshua Bonnici", age: 13, relationship: "Grandson" },
    ],
  },

  hobbies: ["Flying", "Swimming", "Reading", "Photography"],

  // Primary photo alt text — used everywhere the headshot appears
  photo: {
    url: "/images/mikiel-bonnici.png",
    alt: "Captain Mikiel Bonnici — Maltese-American airline pilot at American Airlines",
  },
};

// ---------------------------------------------------------------------------
// Page-level SEO metadata
// ---------------------------------------------------------------------------
export const PAGES: Record<
  string,
  { title: string; description: string; path: string }
> = {
  home: {
    title: "Mikiel Bonnici — Airline Captain & Aviation Professional",
    description:
      "Captain Mikiel Bonnici is a Maltese-American airline pilot with over 25,000 flight hours at American Airlines. Based in Miami, Florida.",
    path: "/",
  },
  about: {
    title: "About Mikiel Bonnici — Background, Education & Personal Life",
    description:
      "Learn about Captain Mikiel Bonnici's journey from Valletta, Malta to Miami, Florida. Education at the University of Malta and Phoenix East Aviation.",
    path: "/about/",
  },
  experience: {
    title: "Captain Mikiel Bonnici — Aviation Career & Experience",
    description:
      "Mikiel Bonnici's aviation career spans 30+ years at American Airlines with 25,000 flight hours. From First Officer to Captain — a lifetime in the skies.",
    path: "/experience/",
  },
  contact: {
    title: "Contact Mikiel Bonnici — Get in Touch",
    description:
      "Contact Captain Mikiel Bonnici. Based in Miami, Florida. Reach out for professional inquiries or speaking engagements.",
    path: "/contact/",
  },
};

// ---------------------------------------------------------------------------
// Target SEO keywords (prioritized)
// ---------------------------------------------------------------------------
export const KEYWORDS = [
  "Mikiel Bonnici",
  "American Airlines Captain",
  "Maltese-American pilot",
  "airline pilot Miami",
  "experienced captain pilot",
  "commercial airline captain",
  "aviation professional Florida",
  "Malta-born pilot",
];
