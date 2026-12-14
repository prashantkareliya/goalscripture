import { MOBILE_TECHNOLOGIES, WEB_TECHNOLOGIES } from "@/data/services";

export const COMPANY_INFO = {
  name: "GoalScripture Technologies",
  shortName: "GoalScripture",
  tagline: "Software development company in Ahmedabad",
  email: "goalscripture@gmail.com",
  phone: "099747 23326",
  // International format for tel: links (India, leading trunk 0 dropped).
  phoneHref: "+919974723326",
  // WhatsApp chat link (same number, digits only with country code).
  whatsappHref: "https://wa.me/919974723326",
  // Short form used where space is tight.
  location: "Ahmedabad, Gujarat",
  address: [
    "Hindva Pride, 104, Amar Jawan Cir,",
    "nr. Sankalp School Road, Nikol,",
    "Ahmedabad, Gujarat 380049",
  ],
  founded: 2025,
};

export const MAP_QUERY =
  "Hindva Pride, Amar Jawan Circle, Nikol, Ahmedabad, Gujarat 380049";

export const REASONS = [
  {
    title: "Direct access to the team",
    body: "You speak with the developers and designers working on your project, not a chain of intermediaries.",
  },
  {
    title: "Clear scope and pricing",
    body: "Every project starts with a written proposal covering features, timeline and cost, so you know what to expect.",
  },
  {
    title: "Regular progress updates",
    body: "You see working software at each milestone and can give feedback while there is still time to act on it.",
  },
  {
    title: "You own everything",
    body: "Source code, cloud accounts and documentation belong to you, so your own team can take over at any time.",
  },
  {
    title: "Support after launch",
    body: "We stay available for fixes, updates and new features once your product is live.",
  },
  {
    title: "Proven technology",
    body: "We use established tools such as React, Next.js, Node.js and AWS that are well supported and easy to hire for.",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We learn about your business, users and goals, review any existing systems, and agree on what needs to be built.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "Wireframes and visual designs show how the product will look and work before development begins.",
  },
  {
    step: "03",
    title: "Development and testing",
    description:
      "We build in short milestones, test as we go and share working versions with you for feedback.",
  },
  {
    step: "04",
    title: "Launch and support",
    description:
      "We deploy to production, hand over documentation and access, and continue with maintenance as needed.",
  },
];

export const TECHNOLOGIES = [
  {
    group: "Web",
    items: [...WEB_TECHNOLOGIES.Frontend, ...WEB_TECHNOLOGIES["CMS & e-commerce"]],
  },
  {
    group: "Mobile",
    items: Object.values(MOBILE_TECHNOLOGIES).flat(),
  },
  {
    group: "Backend",
    // Union of the web backend and database stacks, without duplicates.
    items: [...new Set([...WEB_TECHNOLOGIES.Backend, ...WEB_TECHNOLOGIES.Databases])],
  },
  {
    group: "Cloud & DevOps",
    items: ["AWS", "Google Cloud", "Docker", "Kubernetes", "Terraform", "GitHub Actions"],
  },
  {
    group: "Testing",
    items: ["Playwright", "Vitest", "k6", "OpenTelemetry"],
  },
];

// Industries, each backed by projects in src/data/projects.js (by slug).
export const INDUSTRIES = [
  {
    icon: "restaurant",
    title: "Restaurants & food service",
    body: "Ordering, billing, kitchen and loyalty systems for restaurants, cloud kitchens and food counters.",
    projects: ["billji", "digital-loyalty"],
  },
  {
    icon: "education",
    title: "Education & e-learning",
    body: "Learning platforms with courses, progress tracking and connections to employers.",
    projects: ["front-tier"],
  },
  {
    icon: "health",
    title: "Healthcare & care services",
    body: "Apps that support families, patients and caregivers with information and services.",
    projects: ["pregnancy-odyssey", "noble-hands"],
  },
  {
    icon: "retail",
    title: "Retail & customer loyalty",
    body: "Loyalty programmes and customer apps that keep people coming back to a business.",
    projects: ["digital-loyalty"],
  },
  {
    icon: "media",
    title: "Media & entertainment",
    body: "Streaming and listener apps that bring content and audience interaction to mobile.",
    projects: ["shuddh-desi-radio"],
  },
  {
    icon: "apps",
    title: "Consumer & productivity apps",
    body: "Everyday Android and iOS apps that help people organise their phones and their time.",
    projects: ["tidypigeon"],
  },
];

export const ENGAGEMENT_MODELS = [
  {
    icon: "briefcase",
    title: "Fixed-price project",
    bestFor: "Clear requirements and a defined scope",
    points: [
      "Agreed scope, timeline and cost up front",
      "Payments tied to delivered milestones",
      "Ideal for websites, MVPs and new apps",
    ],
  },
  {
    icon: "users",
    title: "Dedicated developers",
    bestFor: "Ongoing work and growing products",
    points: [
      "Developers working full time on your product",
      "They join your tools, meetings and workflow",
      "Scale the team up or down as needs change",
    ],
  },
  {
    icon: "clock",
    title: "Time & material",
    bestFor: "Evolving scope and continuous improvements",
    points: [
      "Pay for the hours actually worked",
      "Change priorities at any time",
      "Detailed timesheets and regular reports",
    ],
  },
];

export const FAQS = [
  {
    question: "How much does it cost to build a website or app?",
    answer:
      "It depends on the features, the platforms and the design you need. After a free consultation we send a written proposal with the scope, timeline and cost, so you know the price before any work starts.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Your proposal includes a timeline. Smaller websites usually take a few weeks, while larger web and mobile applications take a few months. We deliver in milestones, so you see working software early.",
  },
  {
    question: "Do you build apps for both Android and iOS?",
    answer:
      "Yes. We build cross-platform apps with Flutter, so one codebase runs on Android and iOS. We also handle publishing to Google Play and the App Store.",
  },
  {
    question: "Who owns the source code?",
    answer:
      "You do. The source code, cloud accounts and documentation belong to you, so your own team or another partner can take over at any time.",
  },
  {
    question: "Do you work with clients outside India?",
    answer:
      "Yes. Our portfolio includes projects for clients in the UK and Romania as well as India. We work together over email, phone and video calls.",
  },
  {
    question: "Do you provide support after launch?",
    answer:
      "Yes. We stay available for bug fixes, updates and new features once your product is live, either as needed or through an ongoing maintenance arrangement.",
  },
];
