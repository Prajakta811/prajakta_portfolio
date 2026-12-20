export type Screenshot = {
  src: string;
  title: string;
  caption: string;
};

export type Project = {
  slug: string;
  title: string;
  type: string;
  role: string;
  summary: string;
  cover: string;
  accent: string; // background colour behind the screenshot on cards
  about: string[];
  whatIDid: string[];
  stack: string[];
  learnings: { title: string; text: string }[];
  screenshots: Screenshot[];
  liveUrl?: string; // public, production site (if there is one)
};

export const projects: Project[] = [
  {
    slug: "trexo-edge",
    title: "Trexo Edge",
    type: "Payments platform for businesses",
    role: "Full Stack Developer",
    summary:
      "A platform businesses use to send payouts, collect payments and keep track of every transaction. I work on both the React app and the APIs behind it.",
    cover: "/work/trexo-edge/dashboard.jpg",
    accent: "#2f6b55",
    about: [
      "Trexo Edge is where a business logs in to move money: check balances across their bank accounts, send single or bulk transfers, top up funds and see what's pending, successful or failed.",
      "Most of the hard parts aren't visible on screen. A payout goes out to a bank, the bank replies later through a callback, and the app has to show the right status the whole time. That's the part of the product I've learned the most from.",
    ],
    whatIDid: [
      "Built customer-facing screens in React: dashboard, transfers, fund requests and transaction history",
      "Wrote Node.js / Fastify APIs for transaction lookup, with request validation and authenticated routes",
      "Used PostgreSQL and Prisma for payin and payout reports, including SQL aggregation for totals and amount-slab summaries",
      "Worked on bank callback handling: matching each callback to the right transaction and updating its status",
      "Helped with webhook delivery to merchants using Redis and BullMQ queues",
      "Debugged failed payments by following them from the callback, through the service, to the database row",
    ],
    stack: ["React", "TypeScript", "Node.js", "Fastify", "PostgreSQL", "Prisma", "Redis", "BullMQ"],
    learnings: [
      {
        title: "Pending is a real state",
        text: "A transfer can sit in processing for a while. The UI has to say that honestly instead of guessing, and the backend has to update it when the bank finally answers.",
      },
      {
        title: "Reports must agree with the table",
        text: "If the summary card says 120 successful payouts, the filtered list underneath has to show 120 too. Same filters, same meaning of 'successful', everywhere.",
      },
      {
        title: "Logs save hours",
        text: "Most payment bugs I've fixed were found by reading the callback payload and the database record side by side, not by staring at the code.",
      },
    ],
    screenshots: [
      { src: "/work/trexo-edge/dashboard.jpg", title: "Dashboard", caption: "Balances, transaction counts and linked bank accounts in one place." },
      { src: "/work/trexo-edge/direct-transfer.jpg", title: "Direct transfers", caption: "Transfer history with clear processing, failed and completed states." },
      { src: "/work/trexo-edge/payment-processing.jpg", title: "Payment receipt", caption: "The receipt a user sees while a payout is still processing." },
      { src: "/work/trexo-edge/transfer-modal.jpg", title: "Fund top-up", caption: "Top-up form that writes the amount out in words, so typos are easy to spot." },
    ],
  },
  {
    slug: "sai-siddhi",
    title: "Sai Siddhi",
    type: "Banking admin for a credit society",
    role: "Frontend Developer",
    summary:
      "The back-office system for a co-operative credit society, with separate admin, maker and checker views for customers, transfers and reconciliation.",
    cover: "/work/sai-siddhi/sign-in.jpg",
    accent: "#3e7d8c",
    about: [
      "Shree Sai Siddhi is a co-operative credit society. Their staff use this admin panel every day to open accounts, look up customers, post manual transfers and reconcile bank statements.",
      "Banking work is done in pairs: a maker enters something and a checker approves it. So the same screen often needs to look and behave differently depending on who is logged in.",
    ],
    whatIDid: [
      "Built the admin, maker and checker interfaces in Next.js and TypeScript",
      "Customer search with account-type filters, plus customer summary and document views",
      "Statement, transaction and manual transfer screens connected to the APIs",
      "Reconciliation view for mapping pending bank entries to accounts",
      "Staff management and plan / product screens",
      "Also worked on the society's public website (shreesaisiddhi.co.in), a separate Next.js site",
    ],
    stack: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Axios", "REST APIs"],
    liveUrl: "https://shreesaisiddhi.co.in/",
    learnings: [
      {
        title: "Roles change the screen",
        text: "A checker shouldn't even see the 'create' button. Hiding it is a UX decision; the backend still has to refuse the request either way.",
      },
      {
        title: "Don't lose the customer",
        text: "Staff jump between a customer's summary, documents and statement all the time, so those pages sit together under the customer instead of each needing a new search.",
      },
      {
        title: "Tables with 10,000 rows",
        text: "Reconciliation lists get long. Server-side pagination and good filters matter more here than any visual polish.",
      },
    ],
    screenshots: [
      { src: "/work/live/sai-siddhi-website.jpg", title: "Public website", caption: "The society's live website at shreesaisiddhi.co.in." },
      { src: "/work/sai-siddhi/sign-in.jpg", title: "Sign in", caption: "Login for admin, maker and checker users." },
      { src: "/work/sai-siddhi/customer-summary.jpg", title: "Customer summary", caption: "Customer, account and personal details on one page." },
      { src: "/work/sai-siddhi/reconciliation.jpg", title: "Reconciliation", caption: "Bank entries waiting to be mapped to accounts." },
      { src: "/work/sai-siddhi/transfer.jpg", title: "Manual transfer", caption: "Posting a manual entry with ledger type, dates and supporting documents." },
      { src: "/work/sai-siddhi/staff.jpg", title: "Staff", caption: "Managing staff accounts and their access." },
    ],
  },
  {
    slug: "trexo-admin",
    title: "Trexo Admin",
    type: "Internal operations workspace",
    role: "Frontend Developer",
    summary:
      "The internal panel Trexo's operations team uses to onboard customers, manage resellers, check statements and run reconciliation. Still growing module by module.",
    cover: "/work/trexo-admin/customers.jpg",
    accent: "#5b8a6e",
    about: [
      "Trexo Admin is where the operations team does the behind-the-scenes work: approving new business applications, managing resellers and their clients, reading account statements and fixing reconciliation mismatches.",
      "It's an evolving product. New modules get added often, so a lot of my work has been building pieces that the next module can reuse.",
    ],
    whatIDid: [
      "Built the shared layout, sidebar navigation and page structure in Next.js",
      "Customer and reseller management, including application approval",
      "Account statements with filters and export",
      "Reconciliation screens for completed, pending and reversed transactions",
      "Product and plan configuration screens",
      "Kept API calls in their own service layer, with TanStack Query for caching and loading states",
    ],
    stack: ["Next.js", "TypeScript", "React", "Tailwind CSS", "TanStack Query", "REST APIs"],
    learnings: [
      {
        title: "Reusable from day one",
        text: "Tables, filters and export buttons show up on almost every page, so they're shared components. Adding a new module is mostly wiring up data.",
      },
      {
        title: "Keep API code out of pages",
        text: "Services handle requests; pages handle layout. When an endpoint changes, the fix stays in one place.",
      },
      {
        title: "Wide tables",
        text: "Financial tables have a lot of columns. Letting the table scroll sideways is better than squashing amounts and IDs until they wrap.",
      },
    ],
    screenshots: [
      { src: "/work/trexo-admin/customers.jpg", title: "Customer applications", caption: "Approved business applications with products, status and quick actions." },
      { src: "/work/trexo-admin/resellers.jpg", title: "Reseller clients", caption: "A reseller's clients, balances and KYC status." },
      { src: "/work/trexo-admin/statement.jpg", title: "Account statement", caption: "Statement view with month, year and date-range filters." },
      { src: "/work/trexo-admin/reconciliation.jpg", title: "Reversal reconciliation", caption: "Reversed transactions with fees, GST and reasons." },
    ],
  },
  {
    slug: "white-label",
    title: "White-label Platform",
    type: "Brandable fintech product",
    role: "Frontend Developer",
    summary:
      "One platform that partner companies can rebrand as their own. I built the admin side, including a theme editor that applies a brand's logo and colours everywhere at once.",
    cover: "/work/white-label/theme.jpg",
    accent: "#b8863c",
    about: [
      "Some partners want to offer payments and banking services under their own name. This platform lets them do that: same product underneath, their logo and colours on top.",
      "I built the admin panel and worked on the matching customer-facing screens. The part I'm happiest with is the theme editor, where an admin picks colours and sees a live preview before publishing.",
    ],
    whatIDid: [
      "Built the admin frontend in React and Vite",
      "Theme editor with a live preview of both the admin and customer dashboards",
      "Application and onboarding screens for new business customers",
      "Tenant and reseller management",
      "Wallet, transaction and provider configuration pages",
    ],
    stack: ["React", "JavaScript", "Vite", "Tailwind CSS", "REST APIs"],
    learnings: [
      {
        title: "Colours as variables",
        text: "Every brand colour is a CSS variable. Changing a theme means changing a few values, not rewriting styles.",
      },
      {
        title: "Any colour has to work",
        text: "Partners can pick whatever colour they like, so text, buttons and status badges need to stay readable with any of them.",
      },
      {
        title: "Two audiences",
        text: "Admins want dense data; customers want a calm screen with one clear action. Same brand, different layouts.",
      },
    ],
    screenshots: [
      { src: "/work/white-label/theme.jpg", title: "Theme editor", caption: "Brand name, primary and secondary colours with a live preview." },
      { src: "/work/white-label/applications.jpg", title: "Applications", caption: "New business applications with verification status." },
      { src: "/work/white-label/wallet.jpg", title: "Wallet", caption: "Wallet top-ups with UTR search and approval status." },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
