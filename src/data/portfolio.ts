export type ProjectImage = {
  src: string;
  alt: string;
  caption: string;
};

export type ArchitectureNode = {
  label: string;
  detail: string;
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
  year: string;
  role: string;
  featured: boolean;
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
  image: ProjectImage;
  tags: string[];
  repo?: string;
  demo?: string;
};

export const personalInfo = {
  name: "Mohammad Adnan",
  title: "Full-Stack Developer",
  tagline:
    "Building scalable full-stack applications with 3+ years of experience across backend architecture, AI integration, and cloud deployment.",
  email: "adnanmd2410@gmail.com",
  location: "Pune, India",
  resumeUrl: "/Mohammad_Adnan.pdf",
  social: {
    github: "https://github.com/mdadnan2",
    linkedin: "https://www.linkedin.com/in/mohammadadnan01/",
  },
} as const;

export const skillChips = [
  "Node.js",
  "TypeScript",
  "React",
  "Next.js",
  "NestJS",
  "PostgreSQL",
  "AWS",
] as const;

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
    subtitle: "Healthcare Appointment Platform",
    category: "Full-Stack · Healthcare",
    year: "2024",
    role: "Full-Stack Developer",
    featured: true,
    summary:
      "A role-based appointment platform connecting patients, doctors, and clinic administrators.",
    problem:
      "Clinics were juggling scheduling across phone calls, spreadsheets, and disconnected tools. Patients had no clear view of availability, while staff needed strict role separation and reliable booking records.",
    solution:
      "A full-stack platform where patients book appointments, doctors manage availability, and administrators oversee clinics — built on Next.js and NestJS with JWT authentication and role-based access control.",
    architecture: [
      {
        label: "Web App",
        detail: "Next.js App Router with server components, responsive UI, and Tailwind CSS.",
      },
      {
        label: "API",
        detail: "NestJS REST API with JWT guards, DTO validation, and role policies.",
      },
      {
        label: "Data",
        detail: "PostgreSQL with Prisma models for users, availability, and appointments.",
      },
    ],
    architectureNotes: [
      "Next.js renders public pages and authenticated dashboards, calling the API through guarded routes.",
      "NestJS owns business logic, validation, and RBAC so every request is authorized server-side.",
      "Prisma keeps the schema typed and migrations predictable across environments.",
    ],
    features: [
      "Immediate consultation requests and scheduled appointments",
      "Slot availability and service-aware booking validation",
      "Patient, doctor, and admin authentication with RBAC",
      "React Hook Form and Zod validation in the booking UI",
      "Backend-driven pricing and appointment availability",
      "Payment proof submission, admin verification, and confirmation workflow",
    ],
    tech: ["Next.js", "React.js", "NestJS", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS"],
    challenges: [
      {
        challenge: "Complex permissions across three very different user types.",
        solution:
          "Centralized RBAC guards and policy helpers in NestJS so authorization stayed consistent across endpoints.",
      },
      {
        challenge: "Keeping booking state consistent between client and server.",
        solution:
          "Validated all writes with typed DTOs and wrapped booking changes in database transactions.",
      },
      {
        challenge: "Balancing server-rendered speed with private, authenticated views.",
        solution:
          "Used server components for public content and guarded API calls for private data.",
      },
    ],
    learnings: [
      "Modeling roles and permissions early prevents authorization leaks later.",
      "Typed contracts between the frontend and API remove a whole class of booking bugs.",
    ],
    outcome: [
      "Centralized appointment booking, availability, and payment verification workflows.",
      "Kept role permissions and booking validation enforced by the backend.",
    ],
    image: {
      src: "/projects/mediconnect.svg",
      alt: "Illustration of the MediConnect appointment calendar with patient and doctor role cards.",
      caption: "MediConnect scheduling view — role-aware booking with live availability.",
    },
    tags: ["RBAC", "JWT Auth", "Booking APIs"],
  },
  {
    slug: "slot-optimizer",
    title: "Smart Appointment Slot Optimizer",
    subtitle: "Advanced Scheduling System",
    category: "Backend · Scheduling Engine",
    year: "2024",
    role: "Full-Stack / Backend Developer",
    featured: true,
    summary:
      "Dynamic slot generation with transactional booking and slot-utilization analytics.",
    problem:
      "Static schedules caused double bookings, underused capacity, and manual cleanup around holidays and exceptions.",
    solution:
      "A rule-driven scheduling engine that generates slots from availability, break, and holiday rules, protects booking consistency under concurrent requests, and exposes utilization analytics.",
    architecture: [
      {
        label: "Scheduling API",
        detail: "NestJS service exposing availability, booking, and analytics endpoints.",
      },
      {
        label: "Rules Engine",
        detail: "Pure functions for availability, buffers, holidays, and exception handling.",
      },
      {
        label: "Data Layer",
        detail: "PostgreSQL with Prisma, unique constraints, and indexed slot queries.",
      },
    ],
    architectureNotes: [
      "Slot generation is deterministic, so the same inputs always produce the same available windows.",
      "Booking writes run in a transaction with uniqueness guarantees to prevent double booking.",
      "Analytics endpoints aggregate utilization from indexed, narrow queries.",
    ],
    features: [
      "Dynamic slot generation from availability rules",
      "Holiday and exception handling",
      "Concurrency-safe transactional booking",
      "Slot utilization analytics API",
      "Centralized request validation and exception handling",
      "Appointment trend and slot-utilization reporting APIs",
    ],
    tech: ["Node.js", "TypeScript", "NestJS", "PostgreSQL", "Prisma", "Jest", "Swagger", "AWS"],
    challenges: [
      {
        challenge: "Double bookings under concurrent requests.",
        solution:
          "Combined unique constraints with serializable transactions around booking writes.",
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
      "Concurrency correctness belongs in the database as well as the service layer.",
      "Small, pure scheduling functions are far easier to test than one large booking routine.",
    ],
    outcome: [
      "Centralized availability rules and booking constraints in a consistent scheduling workflow.",
      "Made slot utilization and appointment trends available through reporting APIs.",
    ],
    image: {
      src: "/projects/slot-optimizer.svg",
      alt: "Illustration of the slot optimizer timeline with highlighted available slots and utilization bars.",
      caption: "Slot optimizer — rule-based availability with utilization analytics.",
    },
    tags: ["Concurrency-safe", "Query Optimization", "Analytics API"],
    repo: "https://github.com/mdadnan2/Smart-Appointment-Slot-Optimizer",
  },
  {
    slug: "docmind",
    title: "DocMind",
    subtitle: "RAG-powered Document Chatbot",
    category: "AI / GenAI · Backend",
    year: "2025",
    role: "GenAI / Backend Developer",
    featured: true,
    summary:
      "Chat with your PDFs using semantic search, pgvector embeddings, and grounded Gemini answers.",
    problem:
      "Teams stored critical knowledge in long PDFs that were slow to search, hard to cite, and easy to misquote.",
    solution:
      "A FastAPI service that ingests documents, chunks and embeds text into pgvector, then answers questions with retrieval-augmented generation grounded in the user's own documents.",
    architecture: [
      {
        label: "Ingestion",
        detail: "FastAPI handles multi-user document upload, text extraction, chunking, and embedding generation.",
      },
      {
        label: "Retrieval",
        detail: "PostgreSQL and pgvector run ownership-scoped vector similarity search with context reranking.",
      },
      {
        label: "Generation",
        detail: "Google Gemini receives the relevant context to produce grounded conversational responses.",
      },
    ],
    architectureNotes: [
      "Documents are chunked with overlap so answers keep the surrounding context.",
      "Embeddings live next to relational metadata, keeping access control and search in one place.",
      "The model is instructed to answer only from retrieved context and admit when it cannot.",
    ],
    features: [
      "Multi-user document ingestion, text extraction, and chunking",
      "Embedding generation and vector storage with pgvector",
      "Ownership-scoped semantic search and context reranking",
      "Grounded conversational generation with Google Gemini",
      "JWT authentication and document ownership validation",
      "Document CRUD and Swagger/OpenAPI documentation",
    ],
    tech: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "pgvector", "Google Gemini"],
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
      "Made large document sets queryable in natural language.",
      "Kept every answer tied to retrieved source text, improving trust in the results.",
    ],
    image: {
      src: "/projects/docmind.svg",
      alt: "Illustration of a document being chunked into vectors and answered by a chat interface.",
      caption: "DocMind — document ingestion, vector retrieval, and grounded chat.",
    },
    tags: ["RAG", "pgvector", "Semantic Search"],
  },
  {
    slug: "labnexa",
    title: "LabNexa",
    subtitle: "Pathology Lab Management",
    category: "Backend · Healthcare",
    year: "2023",
    role: "Backend Developer",
    featured: false,
    summary:
      "Backend architecture for lab operations with role-based access and audit trails.",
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
    image: {
      src: "/projects/labnexa.svg",
      alt: "Illustration of lab sample flow with test tubes, reports, and audit checkpoints.",
      caption: "LabNexa — sample lifecycle, reports, and audit checkpoints.",
    },
    tags: ["Backend Architecture", "RBAC", "Audit Trails"],
  },
  {
    slug: "leadflow",
    title: "LeadFlow",
    subtitle: "Sales Lead Management",
    category: "Full-Stack · Sales Ops",
    year: "2023",
    role: "Full-Stack / Backend Developer",
    featured: false,
    summary:
      "Full-stack lead pipeline with ownership rules and automated follow-up workflows.",
    problem:
      "Sales teams tracked leads in spreadsheets, losing ownership, follow-ups, and any reliable view of the pipeline.",
    solution:
      "A React, Node.js, and MongoDB application with pipeline stages, assignment rules, and automated follow-up workflows.",
    architecture: [
      {
        label: "UI",
        detail: "React dashboard for pipeline stages, activity, and lead detail.",
      },
      {
        label: "API",
        detail: "Node.js endpoints for leads, ownership, and workflow automation.",
      },
      {
        label: "Data",
        detail: "MongoDB with indexed pipeline queries and activity history.",
      },
    ],
    architectureNotes: [
      "Workflow transitions are explicit so automation stays predictable.",
      "Follow-up jobs are idempotent, preventing duplicate reminders.",
      "Pipeline views use paginated, indexed queries to stay fast.",
    ],
    features: [
      "Lead capture and pipeline stages",
      "Ownership and assignment rules",
      "Automated follow-up workflows",
      "Contacts, activity tracking, and status transitions",
      "Search, filtering, and pagination",
      "Reporting and frontend API integration",
      "Reusable backend services with validation",
    ],
    tech: ["Node.js", "TypeScript", "Express.js", "MongoDB", "Mongoose", "React.js", "REST APIs"],
    challenges: [
      {
        challenge: "Automation firing unpredictably.",
        solution:
          "Defined explicit state transitions and made workflow jobs idempotent.",
      },
      {
        challenge: "Slow pipeline views as lead volume grew.",
        solution:
          "Added compound indexes and paginated the pipeline endpoints.",
      },
    ],
    learnings: [
      "Predictable automation starts with a small, explicit state machine.",
      "Ownership rules need to be visible in the UI, not just enforced in code.",
    ],
    outcome: [
      "Replaced spreadsheet tracking with a single lead pipeline.",
      "Centralized ownership and follow-ups, improving pipeline visibility.",
    ],
    image: {
      src: "/projects/leadflow.svg",
      alt: "Illustration of a sales pipeline with lead cards moving through stages.",
      caption: "LeadFlow — pipeline stages, ownership, and automated follow-ups.",
    },
    tags: ["Full-Stack", "Workflow Automation", "MongoDB"],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const secondaryProjects = projects.filter((project) => !project.featured);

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
  headline: "I’m drawn to the work behind useful software.",
  paragraphs: [
    "I enjoy tracing a real workflow through its edge cases: who can do what, what happens when availability changes, and where an answer gets its information. Those questions are what make full-stack work rewarding to me.",
    "I’m especially interested in products where thoughtful backend decisions improve everyday use, and in applying AI when its answers can be grounded in reliable information.",
  ],
};
