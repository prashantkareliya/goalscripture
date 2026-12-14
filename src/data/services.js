// Technology stacks for web and mobile, grouped. Shared with the home page
// technology tabs (see TECHNOLOGIES in company.js).
export const WEB_TECHNOLOGIES = {
  Frontend: [
    "HTML5",
    "CSS3",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Angular",
    "Vue.js",
    "Nuxt",
    "Redux",
    "Tailwind CSS",
    "Bootstrap",
    "Material UI",
  ],
  Backend: ["Node.js", "Express.js", "NestJS", "PHP", "Laravel", "Python", "Django", "REST APIs", "GraphQL"],
  Databases: ["PostgreSQL", "MySQL", "MongoDB", "Firebase", "Redis"],
  "CMS & e-commerce": ["WordPress", "Shopify", "Headless CMS"],
};

export const MOBILE_TECHNOLOGIES = {
  "Cross-platform": ["Flutter", "Dart", "React Native", "Expo", "Ionic"],
  Android: ["Kotlin", "Java", "Jetpack Compose", "Android SDK"],
  iOS: ["Swift", "SwiftUI", "Objective-C", "iOS SDK"],
  "Backend & services": [
    "Firebase",
    "Firebase Cloud Messaging",
    "SQLite",
    "REST APIs",
    "GraphQL",
    "Google Maps SDK",
    "In-app purchases",
  ],
};

export const SERVICES = [
  {
    slug: "web-development",
    icon: "code",
    title: "Web Application Development",
    summary:
      "Custom web applications, portals and SaaS products built with React, Next.js, Angular and Node.js.",
    description:
      "We build fast, accessible web applications, from customer portals and business dashboards to complete SaaS products. We can start from scratch or improve a system you already have.",
    includes: [
      "Custom web apps, portals and dashboards",
      "Responsive layouts for desktop, tablet and mobile",
      "Performance and search engine optimization",
    ],
    technologies: WEB_TECHNOLOGIES,
  },
  {
    slug: "mobile-apps",
    icon: "mobile",
    title: "Mobile App Development",
    summary:
      "iOS and Android apps built with Flutter, React Native or native Swift and Kotlin.",
    description:
      "We build cross-platform and native mobile apps that work reliably, including offline use, secure sign-in and push notifications, and we handle publishing to the App Store and Google Play.",
    includes: [
      "Cross-platform apps with Flutter or React Native",
      "Native apps with Swift (iOS) and Kotlin (Android)",
      "Offline data storage and sync",
      "App Store and Google Play publishing",
    ],
    technologies: MOBILE_TECHNOLOGIES,
  },
  {
    slug: "cloud-devops",
    icon: "cloud",
    title: "Cloud & DevOps",
    summary:
      "Secure, cost-aware hosting on AWS and Google Cloud with automated deployments.",
    description:
      "We set up and manage cloud infrastructure that is secure, monitored and easy to scale, with automated build and deployment pipelines so that releases are routine rather than risky.",
    includes: [
      "Cloud setup and migration to AWS or Google Cloud",
      "CI/CD pipelines and automated deployments",
      "Monitoring, alerts and cost reviews",
    ],
    technologies: ["AWS", "Google Cloud", "Docker", "Terraform", "GitHub Actions"],
  },
  {
    slug: "application-security",
    icon: "shield",
    title: "Application Security",
    summary:
      "Security reviews and hardening for your applications and infrastructure.",
    description:
      "We review authentication, access control and third-party dependencies, fix the weaknesses we find, and add automated checks so new problems are caught early.",
    includes: [
      "Secure sign-in, single sign-on and role-based access",
      "Security reviews based on the OWASP Top 10",
      "Automated dependency and secret scanning",
    ],
    technologies: ["OAuth 2.0", "OpenID Connect", "Cloudflare"],
  },
  {
    slug: "ai-automation",
    icon: "sparkle",
    title: "AI Integration & Automation",
    summary:
      "Practical AI features such as document processing, smart search and assistants.",
    description:
      "We add AI to your products and workflows where it saves real time: extracting data from documents, searching your own content, and assistants that cite their sources. Each feature is tested for accuracy and running cost before release.",
    includes: [
      "Data extraction from documents and forms",
      "Search and chat over your own data, with source citations",
      "Accuracy testing and cost controls",
    ],
    technologies: ["Python", "PostgreSQL (pgvector)", "Next.js"],
  },
  {
    slug: "api-integration",
    icon: "plug",
    title: "API Development & Modernization",
    summary:
      "New APIs, third-party integrations and step-by-step upgrades of older systems.",
    description:
      "We design clean REST and GraphQL APIs, connect your systems to the services you rely on, and replace outdated software gradually so your business keeps running throughout.",
    includes: [
      "REST and GraphQL API development",
      "Integrations with payment, CRM and other business systems",
      "Gradual migration plans for legacy software",
    ],
    technologies: ["Node.js", "PostgreSQL", "GraphQL", "Redis"],
  },
  {
    slug: "ui-ux-design",
    icon: "layout",
    title: "UI/UX Design",
    summary:
      "Clear, accessible interfaces and design systems your team can build on.",
    description:
      "We study how your users work, design interfaces that are easy to use, and deliver a reusable component library so that new screens stay consistent.",
    includes: [
      "User flows, wireframes and clickable prototypes",
      "Accessible visual design (WCAG 2.2 AA)",
      "Design systems and component libraries",
    ],
    technologies: ["React", "Design tokens", "WCAG 2.2"],
  },
  {
    slug: "testing-qa",
    icon: "check",
    title: "Testing & Quality Assurance",
    summary:
      "Automated testing that catches problems before your users do.",
    description:
      "We replace slow manual checks with automated end-to-end, regression and load tests, and set up monitoring so that issues in production are found quickly.",
    includes: [
      "Automated end-to-end and regression tests",
      "Load and performance testing",
      "Production monitoring and alerting",
    ],
    technologies: ["Playwright", "Vitest", "k6", "OpenTelemetry"],
  },
];
