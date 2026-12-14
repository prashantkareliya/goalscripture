// Projects we have built or worked on. Descriptions are based on each
// product's own website or app store listing.
//
// relationship: "product" = our own product, "client" = built for a client.
export const PROJECTS = [
  {
    slug: "billji",
    name: "BillJi",
    relationship: "product",
    category: "Restaurant ordering & POS",
    description:
      "A restaurant operating system that brings QR ordering, a walk-in POS, table management, a kitchen display and secure sales reports together in one platform.",
    work: "Product design and full-stack development",
    platforms: ["Web", "Mobile"],
    technologies: ["Flutter", "React", "Node.js"],
    link: { label: "Visit website", href: "https://bill-ji.com/" },
    // Extra content for the featured layout on the Portfolio page.
    details: {
      tagline: "One platform to run an entire restaurant",
      intro: [
        "BillJi is our own product, designed and built in-house. It is made for cloud kitchens, snack houses, fast food counters and dine-in restaurants that want to cut queues and stop juggling separate tools.",
        "Customers scan a QR code and order from their browser with no app to install. Staff take walk-in orders on the POS, the kitchen sees every order on one screen, and owners follow sales from a phone, tablet or PC.",
      ],
      features: [
        {
          title: "QR menu ordering",
          body: "Customers scan, browse the menu and order in the browser. No app required.",
        },
        {
          title: "Smart POS",
          body: "A one-click POS on the dashboard for fast counter billing of walk-in customers.",
        },
        {
          title: "Table management",
          body: "Live table occupancy, running orders and the restaurant floor layout in real time.",
        },
        {
          title: "Kitchen display (KDS)",
          body: "Groups the same dish across orders, so the kitchen can prepare them together.",
        },
        {
          title: "Sales analytics",
          body: "Daily revenue, token counts and category performance at a glance.",
        },
        {
          title: "PIN-protected reports",
          body: "Revenue and sales data stay behind a 6-digit owner PIN, even on kitchen screens.",
        },
        {
          title: "Cloud dashboard",
          body: "Monitor the restaurant remotely from a mobile, tablet or PC.",
        },
        {
          title: "Real-time sync",
          body: "Menu and item availability changes update instantly on every screen.",
        },
      ],
      screenshots: {
        desktop: {
          src: "/images/portfolio/billji-home.webp",
          width: 2880,
          height: 1800,
          alt: "BillJi website home page: Run your entire restaurant from one platform",
        },
        mobile: {
          src: "/images/portfolio/billji-mobile.webp",
          width: 780,
          height: 1688,
          alt: "BillJi website on a mobile phone",
        },
      },
      gallery: [
        {
          src: "/images/portfolio/billji-pos.webp",
          width: 970,
          height: 1260,
          title: "Smart POS",
          caption: "Counter billing for walk-in customers",
          alt: "BillJi POS screen with menu categories, items and order total",
          background: "#f7f8fa",
        },
        {
          src: "/images/portfolio/billji-tables.webp",
          width: 964,
          height: 996,
          title: "Table management",
          caption: "Live occupancy and floor layout",
          alt: "BillJi dashboard showing table occupancy and floor layout",
          background: "#ffffff",
        },
        {
          src: "/images/portfolio/billji-kds.webp",
          width: 1090,
          height: 980,
          title: "Kitchen display",
          caption: "Identical dishes grouped across orders",
          alt: "BillJi kitchen display grouping one dish from several order tokens",
          background: "#0f172b",
        },
        {
          src: "/images/portfolio/billji-reports.webp",
          width: 840,
          height: 1132,
          title: "Secure reports",
          caption: "Sales data behind an owner PIN",
          alt: "BillJi PIN entry screen protecting sales reports",
          background: "#ffffff",
        },
      ],
    },
  },
  {
    slug: "front-tier",
    name: "Front-tier",
    relationship: "client",
    category: "EdTech & recruitment",
    description:
      "An AI-powered learning platform with a built-in job marketplace. Students take courses in tech skills and career credentials, and recruiters connect with them through the talent marketplace.",
    work: "Web platform development",
    platforms: ["Web"],
    technologies: ["Next.js", "PostgreSQL"],
    link: { label: "Visit website", href: "https://front-tier.com/" },
  },
  {
    slug: "tidypigeon",
    name: "TidyPigeon",
    relationship: "client",
    category: "Productivity",
    description:
      "An Android app that brings Gmail cleanup, app organisation, screen-time summaries and call and SMS information together in one place.",
    work: "Mobile app development",
    platforms: ["Android"],
    technologies: ["Flutter"],
    link: { label: "Visit website", href: "https://www.tidypigeon.com/" },
  },
  {
    slug: "noble-hands",
    name: "Noble Hands",
    relationship: "client",
    category: "Elder care services",
    description:
      "An in-home senior care service in Kolkata that connects families with trained, vetted caregivers for attendant care, companionship, check-in visits and more.",
    work: "Mobile app development",
    platforms: ["Mobile"],
    technologies: ["Flutter"],
    link: { label: "Visit website", href: "https://www.noblehands.in/" },
  },
  {
    slug: "digital-loyalty",
    name: "Digital Loyalty",
    relationship: "client",
    category: "Food & drink loyalty",
    description:
      "A loyalty app from Tapp Loyalty that connects customers with the businesses they visit and rewards them for coming back.",
    work: "Mobile app development",
    platforms: ["Android"],
    technologies: ["Flutter"],
    link: {
      label: "View on Google Play",
      href: "https://play.google.com/store/apps/details?id=tapp.digital.loyalty",
    },
  },
  {
    slug: "pregnancy-odyssey",
    name: "Odiseea Sarcinii (Pregnancy Odyssey)",
    relationship: "client",
    category: "Health & parenting",
    description:
      "A pregnancy companion app from Desprecopii Media in Romania, with week-by-week guidance and tools such as a due-date calculator, weight monitor, contraction counter and birth planner.",
    work: "Flutter app development",
    platforms: ["Android"],
    technologies: ["Flutter"],
    link: {
      label: "View on Google Play",
      href: "https://play.google.com/store/apps/details?id=com.pregnancyapp",
    },
  },
  {
    slug: "shuddh-desi-radio",
    name: "Shuddh Desi Radio",
    relationship: "client",
    category: "Entertainment",
    description:
      "The app for an internet radio station playing Indian music. Listeners can tune in live and send song requests for specific programmes.",
    work: "iOS app development",
    platforms: ["iPhone", "iPad"],
    technologies: [],
    link: {
      label: "View on the App Store",
      href: "https://apps.apple.com/in/app/shuddh-desi-radio/id1375725990",
    },
  },
];
