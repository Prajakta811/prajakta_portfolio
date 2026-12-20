// Everything personal lives here, so updating the site is mostly editing this file.

export const profile = {
  name: "Prajakta Shinde",
  role: "Full Stack Developer",
  location: "Mumbai, India",
  email: "prajaktas811@gmail.com",
  phone: "+91 70584 83374",
  phoneLink: "tel:+917058483374",
  github: "https://github.com/Prajakta811",
  githubHandle: "Prajakta811",
  linkedin: "https://www.linkedin.com/in/iam-prajakta-shinde/",
  linkedinHandle: "iam-prajakta-shinde",
  resume: "/resume/prajakta-shinde-resume.pdf",
};

export const experience = [
  {
    role: "Full Stack Developer",
    company: "Trexo Fintech Pvt Ltd",
    place: "Mumbai",
    points: [
      "Build customer and admin screens in React and Next.js: reusable components, validated forms, transaction search, filters, pagination and report exports.",
      "Write Node.js / Fastify REST APIs with request validation, authenticated routes and transaction lookup.",
      "Query financial data with PostgreSQL and Prisma, combining transaction sources with SQL aggregation for payout totals, amount-slab and payment-mode reports.",
      "Trace payment failures through callback data, service logic and database records; work on transaction matching, status updates and webhooks.",
      "Built maker–checker approval flows and role-specific screens for banking operations.",
      "Handle server state with TanStack Query and Axios, and keep large tables fast with React Table and React Window.",
    ],
  },
];

export const education = [
  {
    school: "Masai School",
    course: "Full Stack Web Development, full-time program",
  },
  {
    school: "K.B.P. College of Engineering, Satara",
    course: "Bachelor of Engineering",
  },
];

export const skills = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS"] },
  { group: "Backend", items: ["Node.js", "Fastify", "Express", "REST APIs", "Webhooks"] },
  { group: "Data", items: ["PostgreSQL", "SQL", "Prisma", "Redis", "BullMQ"] },
  { group: "State & forms", items: ["TanStack Query", "Zustand", "Axios", "React Hook Form", "Zod"] },
  { group: "Tools", items: ["Git", "GitHub", "GitLab", "Postman", "Vite"] },
];

// Live production websites, shown in the "Live websites" section on the home page.
export const liveSites = [
  {
    name: "Shree Sai Siddhi",
    url: "https://shreesaisiddhi.co.in/",
    domain: "shreesaisiddhi.co.in",
    image: "/work/live/sai-siddhi-website.jpg",
    text: "Public website for a co-operative credit society: accounts, services, resources and the login to its banking platform.",
    tech: ["Next.js", "React", "Tailwind CSS"],
  },
  {
    name: "Trexo Money",
    url: "https://trexo.money/",
    domain: "trexo.money",
    image: "/work/live/trexo-money.jpg",
    text: "Trexo's main website for personal and business banking: accounts, products and app download.",
    tech: ["Next.js", "React", "Tailwind CSS"],
  },
];
