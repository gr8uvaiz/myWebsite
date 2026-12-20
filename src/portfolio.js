export const email = "iamuvaiz1@gmail.com";
export const resume = "/Mohammad-Uvaiz-Resume.pdf";

export const socials = {
  GitHub: "https://github.com/gr8uvaiz",
  LinkedIn: "https://linkedin.com/in/mohammaduvaiz-57353620b",
  Instagram: "https://www.instagram.com/gr8_uvaiz_/",
};

export const projects = [
  {
    id: "optiwise",
    name: "Optiwise",
    category: "Manufacturing software",
    tags: ["Node.js", "Express.js", "PostgreSQL", "Prisma"],
    description:
      "At AICAN, I build backend services for Optiwise. Manufacturers use the platform to track orders, inventory, and production.",
    study: {
      title: "Faster responses for factory teams",
      challenge:
        "A single order can involve sales, inventory, and production. Teams need current information from each area while the platform handles more than 100,000 API requests a day.",
      approach:
        "I built REST endpoints with Node.js and Express, modeled data in PostgreSQL with Prisma, and optimized the queries behind those endpoints.",
      outcome:
        "The query changes cut API response times by 35%. The APIs I worked on maintained 99.9% uptime.",
    },
    link: "https://aican.co.in/",
    linkText: "Product site",
  },
  {
    id: "pocketpilot",
    name: "PocketPilot",
    category: "Personal finance",
    tags: ["React", "TypeScript", "RTK Query", "Prisma", "Zod"],
    description:
      "I built a personal finance app for recording income and expenses. Users can review recent transactions and page through older ones.",
    study: {
      title: "Browsing a growing transaction history",
      challenge:
        "Someone checking a recent expense only needs the latest entries. Loading the entire account history would mean transferring more data with every new transaction.",
      approach:
        "I connected the React table to REST endpoints with RTK Query. On the server, I used Prisma to scope the query to the signed-in user, sort by creation date, and fetch the requested page.",
      outcome:
        "The table starts with the 10 newest transactions. The service can also narrow results by transaction type, category, or date range before returning a page.",
    },
    link: socials.GitHub + "/pocketpilot",
    linkText: "Source code",
  },
];

export const experience = [
  {
    role: "Software Development Engineer",
    company: "AICAN",
    dates: "Aug 2024 – Present",
    highlights: [
      "Designed an AI-powered SaaS platform for 50+ businesses that improved operational efficiency by 40%.",
      "Cut API response times by 35% by optimizing database queries in Node.js and Express microservices.",
      "Built REST APIs that handle over 100,000 requests a day with 99.9% uptime.",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "AICAN",
    dates: "Feb 2024 – Aug 2024",
    highlights: [
      "Built responsive apps with React and MongoDB and reduced page load times by 30%.",
      "Fixed more than 50 critical bugs and helped improve system stability by 20%.",
    ],
  },
];

export const education = {
  degree: "B.Tech in Computer Science",
  school: "Arya College of Engineering & Research Center, Jaipur",
  dates: "2020 – 2024",
};

export const skills = {
  Languages: ["JavaScript", "Java", "HTML5", "CSS3"],
  Frontend: ["React.js", "Next.js", "Redux", "Tailwind CSS", "Responsive design"],
  Backend: ["Node.js", "Express.js", "RESTful APIs", "Microservices"],
  Databases: ["MongoDB", "PostgreSQL", "Prisma ORM", "Database optimization"],
  "AI tools": ["Antigravity", "Kiro IDE"],
  Specializations: [
    "Full-stack development",
    "System design",
    "API integration",
    "Performance optimization",
  ],
};
