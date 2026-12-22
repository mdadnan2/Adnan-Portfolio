export type ArchitectureNode = {
  label: string;
  detail: string;
};

export type ProjectFlowIcon =
  | "search" | "calendar" | "clipboard" | "payment" | "shield" | "check"
  | "test" | "tag" | "receipt" | "users" | "history" | "upload"
  | "document" | "chunk" | "vector" | "ai" | "schedule" | "breaks"
  | "booking" | "availability" | "slots" | "meal" | "cancel" | "bulk"
  | "pricing" | "analytics" | "discovery" | "manual" | "import"
  | "normalize" | "dedupe" | "review" | "export" | "student" | "profile"
  | "course" | "notification" | "package" | "public" | "enquiry"
  | "status" | "follow-up";

export type ProjectFlowNode = {
  id: string;
  stage: number;
  label: string;
  detail: string;
  icon: ProjectFlowIcon;
};

export type ProjectFlowConnection = {
  from: string;
  to: string;
};

export type ProjectFlow = {
  title: string;
  nodes: ProjectFlowNode[];
  connections: ProjectFlowConnection[];
};

export type Challenge = {
  challenge: string;
  solution: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  year?: string;
  role?: string;
  featured: boolean;
  order: number;
  ownership: "company" | "personal" | "client";
  summary: string;
  problem: string;
  solution: string;
  architecture: ArchitectureNode[];
  architectureNotes: string[];
  features: string[];
  tech: string[];
  challenges: Challenge[];
  learnings: string[];
  outcome: string[];
  flow: ProjectFlow;
  tags: string[];
  repo?: string;
  demo?: string;
  apiDocs?: string;
  scopeNotes?: string[];
};

export const personalInfo = {
  name: "Mohammad Adnan",
  title: "Full-Stack Developer",
  tagline:
    "Building scalable full-stack applications with 3+ years of experience across backend architecture, AI integration, and cloud deployment.",
  email: "adnanmd2410@gmail.com",
  phone: "+91 9356576610",
  location: "Pune, India",
  resumeUrl: "/Mohammad_Adnan.pdf",
  social: {
    github: "https://github.com/mdadnan2",
    linkedin: "https://www.linkedin.com/in/mohammadadnan01/",
  },
} as const;

export type SkillCategoryIcon = "frontend" | "backend" | "database" | "ai" | "cloud" | "tools";
export type SkillTechnologyIcon =
  | "atom" | "triangle" | "braces" | "paintbrush" | "code"
  | "hexagon" | "boxes" | "route" | "flame" | "zap"
  | "database" | "workflow" | "network" | "sparkles" | "search"
  | "scan-search" | "brain" | "cloud" | "container" | "git"
  | "github" | "test" | "file";

export type TechnicalSkillCategory = {
  title: string;
  icon: SkillCategoryIcon;
  technologies: { name: string; icon: SkillTechnologyIcon }[];
};

export const technicalSkillCategories: TechnicalSkillCategory[] = [
  {
    title: "Frontend",
    icon: "frontend",
    technologies: [
      { name: "React.js", icon: "atom" },
      { name: "Next.js", icon: "triangle" },
      { name: "TypeScript", icon: "braces" },
      { name: "Tailwind CSS", icon: "paintbrush" },
      { name: "JavaScript", icon: "code" },
    ],
  },
  {
    title: "Backend & APIs",
    icon: "backend",
    technologies: [
      { name: "Node.js", icon: "hexagon" },
      { name: "NestJS", icon: "boxes" },
      { name: "Express.js", icon: "route" },
      { name: "Hono.js", icon: "flame" },
      { name: "Python", icon: "code" },
      { name: "FastAPI", icon: "zap" },
    ],
  },
  {
    title: "Databases & ORMs",
    icon: "database",
    technologies: [
      { name: "MongoDB", icon: "database" },
      { name: "PostgreSQL", icon: "database" },
      { name: "Prisma", icon: "workflow" },
      { name: "Mongoose", icon: "network" },
    ],
  },
  {
    title: "AI & GenAI",
    icon: "ai",
    technologies: [
      { name: "Gemini", icon: "sparkles" },
      { name: "RAG", icon: "search" },
      { name: "Vector Search", icon: "scan-search" },
      { name: "AI Orchestration", icon: "brain" },
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: "cloud",
    technologies: [
      { name: "AWS", icon: "cloud" },
      { name: "Docker", icon: "container" },
      { name: "Vercel", icon: "triangle" },
      { name: "Netlify", icon: "cloud" },
      { name: "Render", icon: "cloud" },
    ],
  },
  {
    title: "Tools & Testing",
    icon: "tools",
    technologies: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Jest", icon: "test" },
      { name: "Swagger/OpenAPI", icon: "file" },
    ],
  },
];

export type Capability = {
  icon: "backend" | "fullstack" | "systems" | "database" | "ai" | "cloud";
  title: string;
  description: string;
  practice: string;
};

export const capabilities: Capability[] = [
  {
    icon: "backend",
    title: "Backend Architecture",
    description:
      "I shape API and service boundaries around business rules, with validation before requests change data.",
    practice: "Contracts · policy checks · predictable errors",
  },
  {
    icon: "fullstack",
    title: "Full-Stack Development",
    description:
      "I carry a product workflow through the interface, API, and stored state so each step reflects what the service accepted.",
    practice: "Form states · API integration · confirmation flows",
  },
  {
    icon: "systems",
    title: "API & System Engineering",
    description:
      "I keep authentication, permissions, and request checks consistent across protected workflows.",
    practice: "Role boundaries · request validation · error paths",
  },
  {
    icon: "database",
    title: "Database Engineering",
    description:
      "I use constraints, transactions, and focused queries to keep data correct and workflows responsive.",
    practice: "Data integrity · indexing · query selection",
  },
  {
    icon: "ai",
    title: "AI / GenAI",
    description:
      "I build document question-answering flows that retrieve permitted context and keep responses grounded in source material.",
    practice: "Ownership scope · retrieval quality · insufficient-context handling",
  },
  {
    icon: "cloud",
    title: "Cloud & DevOps",
    description:
      "I package services and make deployment steps repeatable across environments.",
    practice: "Container builds · release workflows · cloud delivery",
  },
];

export const projects: Project[] = [
  {
    slug: "mediconnect",
    title: "MediConnect",
    subtitle: "Home Healthcare Booking & Operations",
    category: "Full-Stack · Healthcare",
    year: "2025",
    role: "Full-Stack Developer",
    featured: true,
    order: 1,
    ownership: "company",
    summary:
      "A home healthcare platform for browsing services, requesting appointments, submitting UPI payment proof, and managing bookings through a separate admin application.",
    problem:
      "Home healthcare bookings require service, service-area, appointment, and pricing checks, followed by a clear process for staff to review submitted payment proof.",
    solution:
      "Patients browse care services and submit immediate or scheduled appointment requests. A separate admin app manages bookings and verifies UPI payment proof, with a NestJS API handling validation and persistence.",
    architecture: [
      {
        label: "Public Web",
        detail: "Next.js service pages and a multi-step booking flow with payment instructions and proof submission.",
      },
      {
        label: "API",
        detail: "NestJS REST API validates service and booking data; JWT protection applies to admin routes.",
      },
      {
        label: "Data",
        detail: "PostgreSQL and Prisma store services, service areas, patients, slots, bookings, and payment records.",
      },
    ],
    architectureNotes: [
      "The public site and separate admin app use the NestJS API; the apps do not access the database directly.",
      "The API validates service coverage and appointment slots and calculates booking prices from active service data.",
      "Booking and payment state changes use Prisma transactions; a database uniqueness constraint protects slot assignment.",
    ],
    features: [
      "Public service listings, details, service areas, and FAQs",
      "Immediate or scheduled booking requests with service-specific items",
      "Backend validation for service-area coverage, slots, and prices",
      "UPI payment instructions and payment-proof upload",
      "Admin verification or rejection of submitted payment proof",
      "Admin workflows for bookings, services, slots, and patient records",
    ],
    flow: {
      title: "Healthcare Booking Flow",
      nodes: [
        { id: "services", stage: 0, label: "Browse Services", detail: "Review care services and service areas.", icon: "search" },
        { id: "appointment", stage: 1, label: "Select Appointment", detail: "Choose immediate or scheduled care.", icon: "calendar" },
        { id: "request", stage: 2, label: "Submit Booking Request", detail: "Provide service and appointment details.", icon: "clipboard" },
        { id: "proof", stage: 3, label: "UPI Payment Proof", detail: "Submit proof for staff review.", icon: "payment" },
        { id: "verification", stage: 4, label: "Admin Verification", detail: "Staff approve or reject submitted proof.", icon: "shield" },
        { id: "confirmation", stage: 5, label: "Booking Confirmation", detail: "Booking proceeds after proof approval.", icon: "check" },
      ],
      connections: [
        { from: "services", to: "appointment" },
        { from: "appointment", to: "request" },
        { from: "request", to: "proof" },
        { from: "proof", to: "verification" },
        { from: "verification", to: "confirmation" },
      ],
    },
    tech: ["Next.js", "React.js", "NestJS", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS"],
    challenges: [
      {
        challenge: "Booking details and prices must be validated against current service data.",
        solution:
          "The API validates service coverage and availability and calculates totals from active service records.",
      },
      {
        challenge: "Preventing slot conflicts while booking and payment state changes are processed.",
        solution:
          "Booking writes use database transactions, and a unique slot assignment constraint guards against reuse.",
      },
      {
        challenge: "Separating public booking from staff operations and payment review.",
        solution:
          "A public web app handles service discovery and booking, while staff use a separate admin app with protected API routes.",
      },
    ],
    learnings: [
      "Booking totals should come from service data on the server rather than from a client-supplied amount.",
      "Manual UPI proof review is a distinct workflow from online payment processing.",
    ],
    outcome: [
      "Connects public service discovery and appointment requests to staff booking operations.",
      "Supports UPI proof submission with administrator verification or rejection.",
    ],
    tags: ["Service Booking", "UPI Verification", "Admin Operations"],
  },
  {
    slug: "labnexa",
    title: "LabNexa",
    subtitle: "Pathology Lab Management",
    category: "Backend · Healthcare",
    year: "2024",
    role: "Backend Developer",
    featured: true,
    order: 2,
    ownership: "company",
    summary:
      "A pathology lab management platform for managing test operations, pricing, billing, and staff access. Built with granular role-based permissions and audit trails to control sensitive clinical operations.",
    problem:
      "Pathology labs needed reliable tracking for samples, tests, reports, and staff roles without a unified backend.",
    solution:
      "A Node.js and Express backend with MongoDB that models lab workflows, enforces role-based access, and records audit trails for critical actions.",
    architecture: [
      {
        label: "API",
        detail: "Node.js and Express REST endpoints with validation middleware.",
      },
      {
        label: "Services",
        detail: "Sample, test, and report workflows with role checks and audit hooks.",
      },
      {
        label: "Data",
        detail: "MongoDB collections scoped by role and indexed for lab queries.",
      },
    ],
    architectureNotes: [
      "The API layer delegates test, pricing, billing, and staff workflows to modular business services.",
      "Centralized permission policies and guards enforce granular access for laboratory and clinical actions.",
      "MongoDB and Mongoose support persistence while append-only audit records preserve permission history.",
    ],
    features: [
      "Test management, pricing, and billing workflows",
      "Staff, technician, and multi-admin access roles",
      "Granular RBAC with centralized permission policies",
      "Permission guards and decorators for protected operations",
      "Clinical permissions and append-only permission audit",
      "Centralized validation and Docker deployment workflow",
    ],
    flow: {
      title: "Laboratory Operations Flow",
      nodes: [
        { id: "tests", stage: 0, label: "Test Management", detail: "Manage tests, samples, and reports.", icon: "test" },
        { id: "pricing", stage: 1, label: "Test Pricing", detail: "Maintain test pricing details.", icon: "tag" },
        { id: "billing", stage: 2, label: "Billing Workflow", detail: "Handle billing as part of lab operations.", icon: "receipt" },
        { id: "staff", stage: 3, label: "Staff & Technician Access", detail: "Support staff and technician roles.", icon: "users" },
        { id: "permissions", stage: 4, label: "Permission Controls", detail: "Check access to protected actions.", icon: "shield" },
        { id: "audit", stage: 5, label: "Audit Trail", detail: "Record critical permission changes.", icon: "history" },
      ],
      connections: [
        { from: "tests", to: "pricing" },
        { from: "pricing", to: "billing" },
        { from: "billing", to: "staff" },
        { from: "staff", to: "permissions" },
        { from: "permissions", to: "audit" },
      ],
    },
    tech: ["Node.js", "JavaScript", "Express.js", "MongoDB", "Mongoose", "JWT", "Docker"],
    challenges: [
      {
        challenge: "Protecting sensitive lab data.",
        solution:
          "Scoped queries by role and recorded audit logs for every state change.",
      },
      {
        challenge: "Workflow models that kept evolving with lab processes.",
        solution:
          "Used flexible MongoDB schemas with strict service-layer validation.",
      },
    ],
    learnings: [
      "Audit trails are a product feature in healthcare, not an afterthought.",
      "Flexible schemas still need disciplined validation at the service boundary.",
    ],
    outcome: [
      "Gave lab teams a consistent backend for sample and report workflows.",
      "Made access to sensitive records traceable through audit logs.",
    ],
    tags: ["Backend Architecture", "RBAC", "Audit Trails"],
  },
  {
    slug: "slot-optimizer",
    title: "IntelliSlot",
    subtitle: "Appointment Scheduling System",
    category: "Backend · Scheduling Engine",
    year: "2024",
    role: "Full-Stack / Backend Developer",
    featured: false,
    order: 5,
    ownership: "personal",
    summary:
      "A Next.js and NestJS appointment scheduler using PostgreSQL to calculate timezone-aware slots from provider schedules, breaks, holidays, and bookings.",
    problem:
      "Static appointment schedules lead to double bookings, booking conflicts, and unused time slots. Providers need dynamic availability management to make scheduling more reliable and efficient.",
    solution:
      "A scheduling application that calculates available appointments from provider schedules, breaks, holidays, and existing bookings, with dashboard analytics for provider and patient workflows.",
    architecture: [
      {
        label: "Scheduling API",
        detail: "NestJS API for provider services, availability, appointments, and dashboard workflows.",
      },
      {
        label: "Rules Engine",
        detail: "Reusable date and interval calculations for appointment availability and conflict checks.",
      },
      {
        label: "Data Layer",
        detail: "PostgreSQL with Prisma, unique constraints, and indexed slot queries.",
      },
    ],
    architectureNotes: [
      "Slot generation is deterministic, so the same inputs always produce the same available windows.",
      "Availability calculation accounts for configured schedules and existing appointments.",
      "Analytics endpoints aggregate utilization from indexed, narrow queries.",
    ],
    features: [
      "Dynamic slot generation from availability rules",
      "Appointment booking, history, and status management",
      "Provider service and working-hour configuration",
      "Break and holiday management",
      "Timezone-aware availability calculations",
      "PostgreSQL query optimization",
      "Slot utilization analytics APIs",
      "Reusable request validation",
      "Centralized exception handling",
    ],
    flow: {
      title: "Appointment Scheduling Flow",
      nodes: [
        { id: "provider-schedules", stage: 0, label: "Provider Schedules", detail: "Configured working hours and services.", icon: "schedule" },
        { id: "breaks-holidays", stage: 0, label: "Breaks & Holidays", detail: "Excluded time ranges.", icon: "breaks" },
        { id: "existing-bookings", stage: 0, label: "Existing Bookings", detail: "Already reserved appointment times.", icon: "booking" },
        { id: "availability", stage: 1, label: "Availability Calculation", detail: "Apply schedules and booking rules.", icon: "availability" },
        { id: "available-slots", stage: 2, label: "Available Slots", detail: "Return open appointment times.", icon: "slots" },
        { id: "booking-workflow", stage: 3, label: "Booking Workflow", detail: "Book and manage appointments.", icon: "booking" },
      ],
      connections: [
        { from: "provider-schedules", to: "availability" },
        { from: "breaks-holidays", to: "availability" },
        { from: "existing-bookings", to: "availability" },
        { from: "availability", to: "available-slots" },
        { from: "available-slots", to: "booking-workflow" },
      ],
    },
    tech: ["Next.js", "React", "TypeScript", "NestJS", "PostgreSQL", "Prisma", "Passport JWT", "date-fns", "date-fns-tz"],
    challenges: [
      {
        challenge: "Availability needed to reflect requested intervals and existing appointments.",
        solution:
          "Modeled availability as date intervals and checked requested slots against existing appointments.",
      },
      {
        challenge: "Slot queries slowing down as booking history grew.",
        solution:
          "Added composite indexes and returned only the fields the availability view needed.",
      },
      {
        challenge: "Rule combinations becoming hard to reason about.",
        solution:
          "Extracted scheduling rules into pure functions covered by focused unit tests.",
      },
    ],
    learnings: [
      "Timezone-aware date handling is essential when provider schedules and patient requests cross local boundaries.",
      "Small, pure scheduling functions are far easier to test than one large booking routine.",
    ],
    outcome: [
      "Brings provider availability, appointment management, and patient booking history into one scheduling workflow.",
      "Exposes dashboard analytics for scheduling activity.",
    ],
    tags: ["Availability Rules", "Query Optimization", "Analytics API"],
    repo: "https://github.com/mdadnan2/IntelliSlot.git",
    demo: "https://getsmartslots.vercel.app",
  },
  {
    slug: "docmind",
    title: "DocMind",
    subtitle: "RAG-powered Document Chatbot",
    category: "AI / GenAI · Backend",
    year: "2026",
    role: "GenAI / Backend Developer",
    featured: true,
    order: 3,
    ownership: "company",
    summary:
      "A multi-agent document question-answering application that combines PDF processing, semantic retrieval, reranking, and grounded responses with claim-level verification.",
    problem:
      "Teams stored critical knowledge in long PDFs that were slow to search, hard to cite, and easy to misquote.",
    solution:
      "A FastAPI application that ingests PDFs, retrieves relevant passages from PostgreSQL and pgvector, and coordinates provider-independent AI execution with evidence-aware answer checks.",
    architecture: [
      {
        label: "Ingestion",
        detail: "FastAPI handles PDF ingestion, text extraction, chunking, and embedding generation.",
      },
      {
        label: "Retrieval",
        detail: "PostgreSQL and pgvector support semantic retrieval and reranking of relevant document passages.",
      },
      {
        label: "Generation",
        detail: "An orchestration layer coordinates generation and claim-level verification using retrieved context.",
      },
    ],
    architectureNotes: [
      "Documents are chunked with overlap so answers keep the surrounding context.",
      "Embeddings live next to relational metadata, keeping access control and search in one place.",
      "Claim checks distinguish supported, unsupported, and insufficient-evidence outcomes.",
      "Provider-independent interfaces keep generation and reranking behind shared execution policies.",
    ],
    features: [
      "Multi-user document ingestion, text extraction, and chunking",
      "Embedding generation and vector storage with pgvector",
      "Ownership-scoped semantic search and context reranking",
      "Grounded conversational generation with Google Gemini",
      "JWT authentication and document ownership validation",
      "Document CRUD and Swagger/OpenAPI documentation",
      "Multi-agent execution with shared context and execution metadata",
      "Claim-level verification outcomes for supported, unsupported, or insufficient evidence",
    ],
    flow: {
      title: "AI Document Processing Flow",
      nodes: [
        { id: "ingestion", stage: 0, label: "PDF Ingestion", detail: "Add documents to a user's workspace.", icon: "upload" },
        { id: "processing", stage: 1, label: "Document Processing", detail: "Extract text from uploaded PDFs.", icon: "document" },
        { id: "embeddings", stage: 2, label: "Chunking & Embeddings", detail: "Split text and create embeddings.", icon: "chunk" },
        { id: "retrieval", stage: 3, label: "Vector Retrieval", detail: "Find relevant passages with pgvector.", icon: "vector" },
        { id: "generation", stage: 4, label: "AI Response Generation", detail: "Generate an answer grounded in retrieved context.", icon: "ai" },
        { id: "verification", stage: 5, label: "Claim-level Verification", detail: "Check supported, unsupported, or insufficient claims.", icon: "check" },
      ],
      connections: [
        { from: "ingestion", to: "processing" },
        { from: "processing", to: "embeddings" },
        { from: "embeddings", to: "retrieval" },
        { from: "retrieval", to: "generation" },
        { from: "generation", to: "verification" },
      ],
    },
    tech: ["Python", "FastAPI", "PostgreSQL", "pgvector", "Gemini", "Reranking", "AI Orchestration"],
    challenges: [
      {
        challenge: "Hallucinated answers that were not in the documents.",
        solution:
          "Grounded prompts in retrieved chunks and added an explicit insufficient-context response.",
      },
      {
        challenge: "Irrelevant retrieval for broad questions.",
        solution:
          "Tuned chunk size, overlap, and similarity parameters against real question sets.",
      },
      {
        challenge: "Keeping documents private between users.",
        solution:
          "Enforced JWT auth and per-user scoping at the query layer, not just in the UI.",
      },
    ],
    learnings: [
      "Retrieval quality matters more than prompt cleverness in RAG systems.",
      "Grounding answers in retrieved text is the most effective anti-hallucination tool.",
    ],
    outcome: [
      "Combines document ingestion, retrieval, generation, and claim verification in one question-answering flow.",
      "Reports evidence status so users can distinguish supported claims from missing or conflicting evidence.",
    ],
    tags: ["RAG", "pgvector", "Semantic Search"],
  },
  {
    slug: "tiffin360",
    title: "Tiffin360",
    subtitle: "Tiffin & Meal Management",
    category: "Full-Stack · Meal Management",
    year: "2025",
    role: "Full-Stack Developer",
    featured: true,
    order: 4,
    ownership: "personal",
    summary:
      "A Next.js and NestJS meal-management platform using PostgreSQL for meal scheduling, cancellations and bulk updates, per-user pricing, and spend analytics.",
    problem:
      "Meal providers need a clear way to coordinate meal schedules and bulk changes while users need visibility into their own meal history and costs.",
    solution:
      "A Next.js and NestJS application backed by PostgreSQL and Prisma, with meal-management workflows and user and administrator views.",
    architecture: [
      {
        label: "Web App",
        detail: "Next.js and React interface for meal schedules and account workflows.",
      },
      {
        label: "API",
        detail: "NestJS services for meal operations, administration, and account access.",
      },
      {
        label: "Data",
        detail: "PostgreSQL and Prisma models for meals, users, and price history.",
      },
    ],
    architectureNotes: [
      "Meal records support individual changes and bulk scheduling operations.",
      "Per-user pricing and price history keep meal totals tied to the applicable rate.",
      "Separate user and administrator workflows expose the actions each role needs.",
    ],
    features: [
      "Meal management and scheduling",
      "Meal cancellation and bulk operations",
      "User and administrator workflows",
      "JWT access and refresh authentication",
      "Per-user pricing with price history",
      "Spending analytics and an administrative dashboard",
    ],
    flow: {
      title: "Meal Management Flow",
      nodes: [
        { id: "meal-management", stage: 0, label: "Meal Management", detail: "Manage meal records across user and admin views.", icon: "meal" },
        { id: "scheduling", stage: 1, label: "Schedule Meals", detail: "Create and update meal schedules.", icon: "calendar" },
        { id: "cancellations", stage: 2, label: "Cancellations & Bulk Changes", detail: "Handle individual and bulk meal updates.", icon: "cancel" },
        { id: "pricing-history", stage: 3, label: "Per-user Pricing", detail: "Keep rates with their price history.", icon: "pricing" },
        { id: "spending", stage: 4, label: "Spend Analytics", detail: "Review meal spending summaries.", icon: "analytics" },
      ],
      connections: [
        { from: "meal-management", to: "scheduling" },
        { from: "scheduling", to: "cancellations" },
        { from: "cancellations", to: "pricing-history" },
        { from: "pricing-history", to: "spending" },
      ],
    },
    tech: ["Next.js", "React", "TypeScript", "NestJS", "PostgreSQL", "Prisma", "Tailwind CSS"],
    challenges: [
      {
        challenge: "Keeping bulk scheduling actions aligned with individual meal updates.",
        solution:
          "The application groups meal operations around shared API workflows and persisted meal records.",
      },
      {
        challenge: "Showing useful totals when user prices can differ and change over time.",
        solution:
          "Price history accompanies the per-user pricing model used by meal and spending views.",
      },
    ],
    learnings: [
      "Bulk actions need the same validation and visible outcomes as single-record workflows.",
      "Keeping price history with user-specific pricing makes cost summaries explainable.",
    ],
    outcome: [
      "Brings meal scheduling, cancellation, pricing, and spend views into one application.",
      "Provides distinct workflows for users and administrators.",
    ],
    tags: ["Meal Scheduling", "Price History", "NestJS"],
    repo: "https://github.com/mdadnan2/Tiffin-Management-Service",
    demo: "https://tiffin360.vercel.app/",
    apiDocs: "https://tiffin-management-system-4uoa.onrender.com/api/docs#/",
  },
  {
    slug: "leadflow",
    title: "LeadFlow",
    subtitle: "Business Lead Generation & Enrichment",
    category: "Full-Stack · Data Enrichment",
    year: "2023",
    role: "Full-Stack / Backend Developer",
    featured: false,
    order: 6,
    ownership: "personal",
    summary:
      "A React and Vite lead-generation app with a Node.js and Express API for category- and location-based business discovery, enrichment, duplicate detection, and CSV export.",
    problem:
      "Business research can leave contact data scattered across sources, inconsistent in format, and difficult to review or export.",
    solution:
      "A React and Vite interface backed by Node.js, Express, and MongoDB, with Apify and Puppeteer integrations for business discovery and lead enrichment.",
    architecture: [
      {
        label: "UI",
        detail: "React and Vite interface for lead entry, discovery, search, and review.",
      },
      {
        label: "API",
        detail: "Express endpoints for collection, normalization, enrichment, filtering, and export workflows.",
      },
      {
        label: "Data",
        detail: "MongoDB and Mongoose store normalized lead records for paginated queries.",
      },
    ],
    architectureNotes: [
      "Lead records can be collected by category and location or added manually and through file import.",
      "Normalization and duplicate checks help keep imported and collected records consistent.",
      "The application does not include authentication or scheduled background processing.",
    ],
    features: [
      "Category and location-based business discovery",
      "Manual lead creation and CSV or JSON import",
      "Data normalization and duplicate detection",
      "Publicly available email extraction when found",
      "Search, filtering, and pagination",
      "CSV export",
    ],
    flow: {
      title: "Lead Management Flow",
      nodes: [
        { id: "discovery", stage: 0, label: "Business Discovery", detail: "Search by category and location; capture public email when found.", icon: "discovery" },
        { id: "manual-entry", stage: 0, label: "Manual Entry", detail: "Add a lead directly.", icon: "manual" },
        { id: "file-import", stage: 0, label: "File Import", detail: "Import CSV or JSON records.", icon: "import" },
        { id: "normalization", stage: 1, label: "Normalize Records", detail: "Standardize fields from different sources.", icon: "normalize" },
        { id: "duplicates", stage: 2, label: "Duplicate Checks", detail: "Review records for duplicates.", icon: "dedupe" },
        { id: "lead-review", stage: 3, label: "Search & Review", detail: "Filter and page through lead records.", icon: "review" },
        { id: "csv-export", stage: 4, label: "CSV Export", detail: "Export reviewed lead data.", icon: "export" },
      ],
      connections: [
        { from: "discovery", to: "normalization" },
        { from: "manual-entry", to: "normalization" },
        { from: "file-import", to: "normalization" },
        { from: "normalization", to: "duplicates" },
        { from: "duplicates", to: "lead-review" },
        { from: "lead-review", to: "csv-export" },
      ],
    },
    tech: ["React", "Vite", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Mongoose", "Apify", "Puppeteer", "Axios", "Zod"],
    challenges: [
      {
        challenge: "Records collected from different sources can have inconsistent fields.",
        solution:
          "Normalize the lead data before storage so search and export can work from a consistent shape.",
      },
      {
        challenge: "Slow pipeline views as lead volume grew.",
        solution:
          "Added compound indexes and paginated the pipeline endpoints.",
      },
    ],
    learnings: [
      "Import and scraping workflows need explicit validation and duplicate handling at the data boundary.",
      "External data collection should be represented with its source and limitations clearly.",
    ],
    outcome: [
      "Brings lead discovery, enrichment, review, and export into one workflow.",
      "Supports manual and imported records alongside source-based business discovery.",
    ],
    tags: ["Lead Enrichment", "Deduplication", "CSV Export"],
    repo: "https://github.com/mdadnan2/business-lead-management-platform.git",
  },
  {
    slug: "coaching-management-system",
    title: "Coaching Management System",
    subtitle: "Student & Course Management",
    category: "Full-Stack · Education",
    featured: false,
    order: 7,
    ownership: "client",
    summary:
      "A coaching administration system for student records, courses, chapters, profiles, and notification preferences.",
    problem:
      "Coaching operations need connected student, course, and chapter records alongside administrative views and account workflows.",
    solution:
      "A React application backed by Redux Toolkit and Material UI, integrated with an Express and MongoDB API for student and course management.",
    architecture: [
      { label: "Web App", detail: "React, Redux Toolkit, and Material UI power student and administration interfaces." },
      { label: "API", detail: "Express and Node.js provide REST endpoints and JWT-based account flows." },
      { label: "Data", detail: "MongoDB and Mongoose model student, course, and chapter records." },
    ],
    architectureNotes: [
      "The frontend integrates with REST endpoints for student, course, and chapter workflows.",
      "Redux Toolkit manages shared client state across related screens.",
      "The API includes account, notification preference, and administrative statistics endpoints.",
    ],
    features: [
      "Student registration and account workflows",
      "Student profiles and management",
      "Course and chapter management",
      "Notification settings",
      "Administrative statistics",
      "Email service integration",
      "Swagger API documentation",
    ],
    flow: {
      title: "Coaching Management Flow",
      nodes: [
        { id: "registration", stage: 0, label: "Student Registration", detail: "Create student accounts.", icon: "student" },
        { id: "profiles", stage: 1, label: "Student Profiles", detail: "Manage student information.", icon: "profile" },
        { id: "courses", stage: 2, label: "Courses & Chapters", detail: "Organize learning records.", icon: "course" },
        { id: "notifications", stage: 3, label: "Notification Settings", detail: "Manage user preferences.", icon: "notification" },
        { id: "administration", stage: 4, label: "Admin Statistics", detail: "Review administrative summaries.", icon: "analytics" },
      ],
      connections: [
        { from: "registration", to: "profiles" },
        { from: "profiles", to: "courses" },
        { from: "courses", to: "notifications" },
        { from: "notifications", to: "administration" },
      ],
    },
    tech: ["React", "Redux Toolkit", "Material UI", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Swagger"],
    challenges: [
      { challenge: "Keeping student and course workflows connected across the UI and API.", solution: "Integrated React views with REST endpoints and organized shared client state with Redux Toolkit." },
      { challenge: "Supporting account settings and administration tasks around the same student records.", solution: "Separated the relevant interface and API workflows while preserving shared student data." },
    ],
    learnings: [
      "Client state is easier to maintain when related student and course data has clear ownership.",
      "Administrative views should communicate the same source data used by day-to-day workflows.",
    ],
    outcome: [
      "Connects student and course management workflows through an integrated web application and API.",
      "Provides administration views for student records and system activity.",
    ],
    tags: ["Student Management", "REST API", "MongoDB"],
    repo: "https://github.com/mdadnan2/Coaching-Management-System",
    demo: "https://coaching360.vercel.app/",
  },
  {
    slug: "al-kadir-travel-agency",
    title: "Al-Kadir Travel Agency",
    subtitle: "Travel Website & Enquiry Management",
    category: "Full-Stack · Travel",
    year: "2026",
    role: "Full-Stack Developer",
    featured: false,
    order: 8,
    ownership: "client",
    summary:
      "A public travel website paired with administrative tools for managing packages and customer enquiries.",
    problem:
      "A travel business needs a public destination for packages and a separate workflow to review and follow up on enquiries.",
    solution:
      "A monorepo with a Next.js public website, an administration interface, and an Express API backed by PostgreSQL.",
    architecture: [
      { label: "Public Web", detail: "Next.js and React pages present travel packages and collect enquiries." },
      { label: "Admin Web", detail: "Administrative screens support package management and enquiry follow-up workflows." },
      { label: "API & Data", detail: "Express endpoints and PostgreSQL support package, service, and enquiry records." },
    ],
    architectureNotes: [
      "The repository separates the public site, administration interface, and API applications.",
      "Zod validates request data at application boundaries.",
      "The API models enquiry status, notes, and follow-up activity for administrative review.",
    ],
    features: [
      "Public travel website and package pages",
      "Package and service management APIs",
      "Enquiry submission and administration",
      "Enquiry listing, filtering, and status updates",
      "Notes and follow-up workflows",
      "Administrative dashboard statistics",
    ],
    flow: {
      title: "Travel Enquiry Flow",
      nodes: [
        { id: "packages", stage: 0, label: "Package Management", detail: "Manage travel packages and services.", icon: "package" },
        { id: "public-site", stage: 1, label: "Public Package Pages", detail: "Present travel packages to visitors.", icon: "public" },
        { id: "enquiry", stage: 2, label: "Enquiry Submission", detail: "Collect customer travel enquiries.", icon: "enquiry" },
        { id: "admin-review", stage: 3, label: "Admin Review", detail: "Review submitted enquiries.", icon: "review" },
        { id: "status-notes", stage: 4, label: "Status & Notes", detail: "Track updates and enquiry notes.", icon: "status" },
        { id: "follow-up", stage: 5, label: "Follow-up", detail: "Continue enquiry follow-up work.", icon: "follow-up" },
      ],
      connections: [
        { from: "packages", to: "public-site" },
        { from: "public-site", to: "enquiry" },
        { from: "enquiry", to: "admin-review" },
        { from: "admin-review", to: "status-notes" },
        { from: "status-notes", to: "follow-up" },
      ],
    },
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Express.js", "PostgreSQL", "JWT", "Zod"],
    challenges: [
      { challenge: "Coordinating public browsing with administrative enquiry handling across separate apps.", solution: "Organized the work as distinct web, admin, and API applications in a monorepo." },
      { challenge: "Making follow-up work visible after an enquiry arrives.", solution: "Modeled status changes and notes as part of the enquiry management workflow." },
    ],
    learnings: [
      "Separate public and administrative surfaces can share a domain model while serving different tasks.",
      "Enquiry records need a clear status and follow-up history to support ongoing work.",
    ],
    outcome: [
      "Pairs a public travel presence with enquiry and package administration workflows.",
      "Centralizes enquiry review, notes, and status management for follow-up.",
    ],
    tags: ["Monorepo", "PostgreSQL", "Enquiry Workflow"],
    repo: "https://github.com/mdadnan2/Al-Kadir-Travel-Agency",
    demo: "https://alkadirtravels.vercel.app/",
    scopeNotes: [
      "The admin enquiry service can use an explicitly isolated mock data source; mock records should not be presented as live API data.",
      "The repository documents an API-ready login boundary, but does not claim a production authentication implementation.",
    ],
  },
];

export const orderedProjects = [...projects].sort((a, b) => a.order - b.order);
export const featuredProjects = [...projects]
  .filter((project) => project.featured)
  .sort((a, b) => a.order - b.order);
export const secondaryProjects = [...projects]
  .filter((project) => !project.featured)
  .sort((a, b) => a.order - b.order);
export const companyProjects = [...projects]
  .filter((project) => project.ownership === "company")
  .sort((a, b) => a.order - b.order);
export const personalProjects = [...projects]
  .filter((project) => project.ownership === "personal")
  .sort((a, b) => a.order - b.order);
export const clientProjects = [...projects]
  .filter((project) => project.ownership === "client")
  .sort((a, b) => a.order - b.order);
export const experience = {
  company: "Broadstairs IT Solutions",
  role: "Software Developer",
  period: "January 2024 — Present",
  location: "Pune, India",
  summary:
    "Working across production APIs, user-facing features, and the data rules behind them.",
  points: [
    "Build and maintain REST APIs with Express.js, NestJS, and Hono.js, alongside full-stack product features.",
    "Implement authentication and role-based access for product workflows, including JWT and Firebase Authentication.",
    "Work with MongoDB and PostgreSQL; document APIs, write Jest tests, review code, and debug issues with the team.",
    "Containerize services with Docker and deploy them on AWS.",
  ],
  tech: ["Node.js", "Express.js", "NestJS", "Hono.js", "TypeScript", "React.js", "MongoDB", "PostgreSQL", "Docker", "AWS", "Jest"],
};

export const internship = {
  company: "Broadstairs IT Solutions",
  role: "Software Developer Intern",
  period: "July 2023 — December 2023",
  summary:
    "Contributed backend features and supported testing, debugging, and database work.",
  points: [
    "Developed REST API features with JavaScript, Node.js, Express.js, and MongoDB.",
    "Supported backend functionality through debugging, testing, and database operations.",
  ],
  tech: ["JavaScript", "Node.js", "Express.js", "MongoDB", "REST APIs"],
};

export const approach = [
  {
    icon: "architecture",
    title: "Start with the workflow",
    description:
      "Map roles, rules, and exception paths before choosing service boundaries. This shaped the appointment roles and scheduling rules in my case studies.",
  },
  {
    icon: "security",
    title: "Enforce rules at boundaries",
    description:
      "Validate requests and check permissions at the API boundary; use transactions and database constraints where bookings must stay consistent.",
  },
  {
    icon: "performance",
    title: "Optimize the data path",
    description:
      "Use query shape and indexes where access patterns call for them, as in the slot availability and utilization APIs.",
  },
  {
    icon: "reliability",
    title: "Ground AI in evidence",
    description:
      "Retrieve document chunks within each user’s scope, ground answers in that context, and handle questions the documents cannot answer.",
  },
] as const;

export const education = {
  qualification: "B.Voc. (Software Development)",
  period: "2022 — 2025",
  institution: "Arvind Gavali College of Engineering, Satara",
};

export const certifications = [
  "AI Tools & Claude Workshop — be10x",
  "Practical GitHub Copilot — LinkedIn Learning Community",
  "Unlocking The Power Of JavaScript — Scaler Topics",
  "Introduction to MongoDB — Simplilearn SkillUp",
] as const;

export const about = {
  headline: "I’m a Full-Stack Developer who likes following a feature from the interface to the data and rules behind it.",
  paragraphs: [
    "I build full-stack product features and backend APIs with Node.js, Express, and NestJS. I care about how API contracts, service rules, and database design fit together, and how those decisions carry through to the user-facing workflow.",
    "Across appointment and document projects, I’ve worked through access rules, data consistency, and retrieval behavior. For practical AI and RAG systems, I focus on finding relevant source material, grounding answers in it, and handling cases where the evidence is limited.",
  ],
};
