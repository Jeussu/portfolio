export const PROFILE = {
    name: "Do The Vinh",
    title: "Fullstack .NET Developer (Backend-focused)",
    stack: "ASP.NET Core, SQL Server, WinForms/DevExpress, ReactJS",
    headline: "Fullstack .NET Developer (Backend-focused) | ASP.NET Core, SQL Server, WinForms/DevExpress, ReactJS",
    tagline:
        "4+ years building ERP and logistics systems in .NET, from SQL tuning and reconciliation to a full-stack platform running in production.",
    supporting:
        "Backend-focused full-stack .NET developer with 4+ years of .NET experience, mainly building ERP and logistics systems across finance, reporting, reconciliation, and workflow-heavy operations, from ASP.NET Core services to WinForms/DevExpress client-server applications.",
    location: "Hanoi, Vietnam",
    summary:
        "Strong in C#, ASP.NET Core, EF Core, SQL Server/MySQL, OOP/design patterns, and service integration (REST, WCF/SOAP); improved heavy reporting runtime by about 40% and reduced DB cost by about 30%. Delivered a paid production full-stack platform end to end as sole engineer (ASP.NET Core 10 + Next.js/React), using AI coding agents under spec-first, CI-gated review.",
    cvLink: "https://drive.google.com/file/d/10wdQDhaehoLF9H0JlTtEFaPUCnCRPFhZ/view?usp=sharing",
    email: "vinhdt1406@gmail.com",
    phone: "+84 964 063 455",
    linkedin: "https://www.linkedin.com/in/vinhdt10",
    github: "https://github.com/Jeussu",
}

export const SITE_URL = "https://vinh-portfolio-self.vercel.app"

// The two systems with a case study: what every page that mentions them shows.
export const THUY_NGA = {
    name: "Thuý Nga Wedding & Event",
    caseStudy: "/case-studies/thuy-nga-wedding",
    live: "https://thuyngawedding.vn/",
    // A public, documentation-only repository.
    showcaseRepo: "https://github.com/Jeussu/thuynga-wedding-showcase",
    ownership:
        "Full ownership of a smaller system: scope, architecture, security, testing, deployment, and production delivery.",
    summary:
        "A client platform in production for a wedding and event decoration business in Hanoi: a public Vietnamese website plus an internal CMS and CRM for leads, customers, events, appointments, quotations with PDF output, and payment tracking. I was the sole engineer from requirements to go-live, including architecture, security, testing, and deployment, with 2FA, idempotent workflows, real-database integration tests, and Playwright E2E tests in CI.",
    stack: "ASP.NET Core 10, EF Core 10, SQL Server, Next.js\u00a016, React 19, TypeScript, xUnit, Playwright, GitHub Actions",
    sourceNote: "The production source code is private. The showcase repository is a documentation-only case study.",
}

export const THUY_NGA_LINKS = [
    { label: "Read the case study", href: THUY_NGA.caseStudy },
    { label: "Open the live site", href: THUY_NGA.live },
    { label: "Showcase repository", href: THUY_NGA.showcaseRepo },
]

export const H2ALL = {
    name: "H2ALL / FastLink",
    caseStudy: "/case-studies/h2all-fastlink",
    ownership:
        "Assigned work inside a large enterprise platform: reporting, reconciliation, and tracing from WinForms to SQL.",
    summary:
        "Assigned finance, import, reporting, and reconciliation work inside a large enterprise ERP/logistics platform built on WinForms clients and hybrid WCF / Web API services. I did not own the full platform.",
    stack: ".NET / C#, WinForms / WPF, WCF + Web API, SQL Server / MySQL",
    // From the client down to the database.
    layers: ["WinForms / WPF client", "WCF + Web API + wrappers", "Handler and business logic", "Data layer and database"],
}

export const METRICS = [
    {
        value: "~40%",
        label: "Report runtime improvement",
        description: "Improved heavy finance and reporting flows used by operations and finance teams.",
        href: "/case-studies/h2all-fastlink#performance",
    },
    {
        value: "~30%",
        label: "Lower DB/query cost",
        description: "Reduced expensive report/query paths through plan review, query cleanup, and targeted indexing.",
        href: "/case-studies/h2all-fastlink#performance",
    },
    {
        value: "30k+",
        label: "Rows handled reliably",
        description: "Supported large search and report flows where performance and usability both mattered in production.",
        href: "/case-studies/h2all-fastlink#performance",
    },
    {
        value: "Cross-source",
        label: "Reconciliation accuracy",
        description: "Improved business-key mapping and beginning-balance handling to strengthen import debt reporting.",
        href: "/case-studies/h2all-fastlink#reconciliation",
    },
]

export const SKILLS = {
    backend: [
        "C#",
        "ASP.NET Core Web API",
        "EF Core",
        "LINQ",
        "OOP/SOLID",
        "Design Patterns",
        "DI",
        "Middleware",
        "Logging",
    ],
    data: [
        "SQL Server",
        "MySQL",
        "PostgreSQL",
        "Indexing",
        "Execution Plans",
        "Transactions",
        "Stored Procedures",
    ],
    frontend: ["ReactJS", "Next.js (App Router)", "TypeScript", "JavaScript", "Tailwind CSS", "HTML/CSS"],
    integration: [
        "REST",
        "WCF/SOAP",
        "Docker Compose",
        "nginx",
        "GitHub Actions (CI)",
    ],
    testing: [
        "xUnit",
        "Playwright",
        "Git/GitHub",
        "TFS (basic)",
        "Postman/Swagger",
        "Profiling",
        "Debugging",
    ],
    ai: ["Claude Code", "Codex", "Spec-first Tasks", "PR Review", "CI-gated Merges"],
    desktop: [
        "WinForms (.NET Framework 4.8)",
        "WPF",
        "DevExpress UI/Reporting",
        "ClickOnce Deployment",
    ],
} as const

export type Skill = (typeof SKILLS)[keyof typeof SKILLS][number]

export const DOMAIN_KNOWLEDGE =
    "Business domains: ERP and logistics systems, finance, receivables and debt logic, import operations, reporting and BI workflows, audit and history-oriented systems, and multi-source aggregation."

// The work on the skills section of the home page, with the role or kind of project it was.
export const WORK = [
    { id: "h2all", name: H2ALL.name, note: "HNC International JSC" },
    { id: "thuy-nga", name: THUY_NGA.name, note: "Sole engineer" },
    { id: "fpt", name: "FPT Software", note: "Petronas, oil and gas" },
    { id: "nzwalks", name: "NZWalks", note: "Backend practice project" },
    { id: "bulkybook", name: "BulkyBook (v2)", note: "Earlier MVC project" },
    { id: "mini-h2all", name: "Mini H2ALL", note: "Capstone" },
] as const

export type WorkId = (typeof WORK)[number]["id"]

/*
 * Where each skill was used. Every entry is backed by PROJECTS, EXPERIENCE, PROFILE.summary or one of the two case study
 * pages, with two additions. Vinh confirmed C# for FPT Software, NZWalks and Mini H2ALL and Swagger for NZWalks. LINQ, DI,
 * middleware and logging for Thuý Nga were read in its private source code (ThuyNgaWedding.Api). Skills without evidence
 * stay out of this list and are shown without a link to any work.
 */
export const SKILL_USE: Partial<Record<Skill, readonly WorkId[]>> = {
    "C#": ["h2all", "thuy-nga", "fpt", "nzwalks", "bulkybook", "mini-h2all"],
    "ASP.NET Core Web API": ["thuy-nga", "fpt", "nzwalks", "mini-h2all"],
    "EF Core": ["thuy-nga", "nzwalks", "mini-h2all"],
    LINQ: ["thuy-nga"],
    DI: ["thuy-nga"],
    Middleware: ["thuy-nga"],
    Logging: ["thuy-nga", "fpt"],
    "SQL Server": ["h2all", "thuy-nga", "fpt", "nzwalks"],
    MySQL: ["h2all", "bulkybook"],
    PostgreSQL: ["mini-h2all"],
    Indexing: ["h2all"],
    "Execution Plans": ["h2all"],
    Transactions: ["thuy-nga"],
    "Stored Procedures": ["h2all"],
    ReactJS: ["thuy-nga"],
    "Next.js (App Router)": ["thuy-nga"],
    TypeScript: ["thuy-nga"],
    "Tailwind CSS": ["thuy-nga"],
    REST: ["h2all"],
    "WCF/SOAP": ["h2all"],
    "Docker Compose": ["thuy-nga", "mini-h2all"],
    nginx: ["thuy-nga"],
    "GitHub Actions (CI)": ["thuy-nga"],
    xUnit: ["thuy-nga", "mini-h2all"],
    Playwright: ["thuy-nga"],
    "Git/GitHub": ["thuy-nga", "fpt"],
    "TFS (basic)": ["fpt"],
    "Postman/Swagger": ["fpt", "nzwalks"],
    Debugging: ["h2all", "fpt"],
    "Claude Code": ["thuy-nga"],
    "Spec-first Tasks": ["thuy-nga"],
    "PR Review": ["thuy-nga"],
    "CI-gated Merges": ["thuy-nga"],
    "WinForms (.NET Framework 4.8)": ["h2all"],
    WPF: ["h2all"],
    "DevExpress UI/Reporting": ["h2all"],
    "ClickOnce Deployment": ["h2all"],
}

export type TraceNode = { title: string; description: string }

export type TraceSystem = {
    id: string
    name: string
    caseStudy: string
    // The path a request takes, from the client down to the database.
    nodes: [TraceNode, TraceNode, TraceNode, TraceNode]
}

export const TRACE_SYSTEMS: [TraceSystem, TraceSystem] = [
    {
        id: "h2all-fastlink",
        name: H2ALL.name,
        caseStudy: H2ALL.caseStudy,
        nodes: [
            { title: "WinForms / WPF client", description: "Operational screens and reporting" },
            { title: "WCF + Web API", description: "Service wrappers and endpoints" },
            { title: "Handler → BL → DL", description: "Validation, business rules, data access" },
            { title: "SQL Server / MySQL", description: "Reporting queries and reconciliation" },
        ],
    },
    {
        id: "thuy-nga-wedding",
        name: THUY_NGA.name,
        caseStudy: THUY_NGA.caseStudy,
        nodes: [
            { title: "Next.js 16", description: "Public website and admin UI" },
            { title: "ASP.NET Core 10 API", description: "Authentication, antiforgery, rate limiting" },
            { title: "Core", description: "Business rules and server-side money" },
            { title: "SQL Server", description: "EF Core 10, append-only payments" },
        ],
    },
]

export type ReportStep = {
    title: string
    text: string
    // Index of the layer the step happens in, or "all" for the whole path.
    layer: number | "all"
}

export const REPORT_TRACE: { title: string; intro: string; layers: string[]; steps: ReportStep[]; caseStudy: string } = {
    title: "Tracing an import debt report from screen to SQL",
    intro: "H2ALL / FastLink is a large, long-lived logistics ERP. This was assigned work inside it, not ownership of the whole platform.",
    layers: H2ALL.layers,
    steps: [
        {
            title: "The report",
            text: "A detailed import debt report in a legacy reporting flow. The beginning balances have to be right, because finance works with the result.",
            layer: 0,
        },
        {
            title: "The service path",
            text: "I followed the request from the form, through the service wrappers, to the code that answers it.",
            layer: 1,
        },
        {
            title: "The business rules",
            text: "In the handler and the business logic (BL), I refined how beginning balances are handled, so that prior balances are carried into the report correctly.",
            layer: 2,
        },
        {
            title: "The data",
            text: "In the data layer (DL) and SQL, I identified the correct business key between legacy debt balances and shipment data. Incomplete keys are filtered out, which reduces incorrect matches.",
            layer: 3,
        },
        {
            title: "The result",
            text: "Figures are more consistent across data sources, and the reporting logic is easier to validate and maintain.",
            layer: "all",
        },
    ],
    caseStudy: H2ALL.caseStudy,
}

export type ShowcaseView = {
    id: "website" | "leads" | "quotations" | "payments" | "calendar"
    name: string
    caption: string
    // True for both the wide and the phone screenshot.
    alt: string
    demoData: boolean
}

// Each view has two images in public/images/thuy-nga: <id>.webp and <id>-phone.webp.
export const SHOWCASE: { title: string; intro: string; views: ShowcaseView[] } = {
    title: THUY_NGA.name,
    intro: "A public website, CMS, and CRM for a wedding and event decoration business in Hanoi. I was the sole engineer, from requirements to public go-live on 22 October 2026.",
    views: [
        {
            id: "website",
            name: "Public website",
            caption: "Server-rendered pages that the business maintains through its own CMS.",
            alt: "Home page of the Thuý Nga website: the business name over a close-up photo of white and red flowers.",
            demoData: false,
        },
        {
            id: "leads",
            name: "Leads",
            caption: "Submissions are idempotent, and each lead converts to a customer and an event exactly once.",
            alt: "Lead list in the admin: requests with their sender, event type, event date, district, and status.",
            demoData: true,
        },
        {
            id: "quotations",
            name: "Quotations",
            caption: "Totals, discounts, and deposits are calculated on the server in whole đồng.",
            alt: "Quotation in the admin: numbered decoration items with their quantity, unit price, and line total.",
            demoData: true,
        },
        {
            id: "payments",
            name: "Payments",
            caption: "A recorded payment is cancelled and re-recorded, never edited, and the balance is derived on every read.",
            alt: "Event page in the admin: a total of 31,000,000 đồng, 21,300,000 recorded, 9,700,000 remaining, and the payment history.",
            demoData: true,
        },
        {
            id: "calendar",
            name: "Calendar",
            caption: "Consultations and site surveys appear in one month view.",
            alt: "Month calendar in the admin: January 2027 with consultations, site surveys, and events marked on their days.",
            demoData: true,
        },
    ],
}

const SOMEE_NOTE = "Free hosting, HTTP only. The demo may take ~10 s to load."

export type Project = {
    slug: string
    name: string
    summary: string
    stack: string
    code?: string
    demo?: string
    // Code of an earlier version.
    firstVersion?: string
    note?: string
    image?: { src: string; alt: string }
    // Also listed on the home page.
    onHome: boolean
}

// Projects without a case study, in the order they are shown.
export const PROJECTS: Project[] = [
    {
        slug: "nzwalks-web-api",
        name: "NZWalks",
        summary:
            "A backend practice project: a small multi-project ASP.NET Core 8 solution. Its Web API offers CRUD for regions and walks, JWT authentication, and image upload on EF Core and SQL Server, and a server-rendered MVC UI currently manages regions through it.",
        stack: "ASP.NET Core 8, Web API, MVC UI, EF Core, SQL Server, JWT",
        code: "https://github.com/Jeussu/NZWalks",
        demo: "http://vinh-nzwalks-api.somee.com/swagger",
        note: SOMEE_NOTE,
        image: {
            src: "/images/projects/nzwalks.webp",
            alt: "Swagger page of the NZ Walks API, listing its authentication, image upload, and health endpoints.",
        },
        onHome: true,
    },
    {
        slug: "bulkybook-v2",
        name: "BulkyBook (v2)",
        summary:
            "An earlier ASP.NET Core MVC practice project with identity, admin workflows, reporting, and Stripe-backed checkout. It helped me build a web and backend foundation before I moved deeper into APIs.",
        stack: "ASP.NET Core MVC, C#, MySQL, Identity, Stripe, Reporting",
        code: "https://github.com/Jeussu/BulkyBook1",
        demo: "http://vinh-bulkybook.somee.com/",
        note: SOMEE_NOTE,
        image: {
            src: "/images/projects/bulkybook.webp",
            alt: "Home page of the BulkyBook shop: a featured collection of technical books above a search form with filters.",
        },
        onHome: true,
    },
    {
        slug: "portfolio-v1-to-v2",
        name: "Portfolio Website",
        summary:
            "This website, a self-directed rebuild from a static HTML, CSS, and JavaScript site to a structured Next.js and TypeScript application with case studies. The two public repositories document that progression.",
        stack: "Next.js 16, React 19, TypeScript, Tailwind CSS, Vercel",
        code: "https://github.com/Jeussu/portfolio",
        firstVersion: "https://github.com/Jeussu/portfolio-website",
        onHome: false,
    },
    {
        slug: "mini-h2all",
        name: "Mini H2ALL",
        summary:
            "A capstone .NET Web API with EF Core, PostgreSQL, and Docker Compose, covered by 40+ xUnit tests. It is capstone work, not enterprise production.",
        stack: ".NET Web API, EF Core, PostgreSQL, Docker Compose, xUnit",
        note: "No public repo or demo is shared for this capstone.",
        onHome: true,
    },
]

// The entry in EXPERIENCE that the H2ALL / FastLink work belongs to.
export const H2ALL_JOB = {
    company: "HNC International JSC",
    role: ".NET Developer (ERP/Logistics)",
    period: "02/2023 - Present",
    tech: "WinForms .NET 4.8 (ClickOnce), DevExpress, .NET 8 services, REST + WCF/SOAP gateways, SQL Server/MySQL",
    achievements: [
        "Delivered production changes across finance/import workflows, debt reporting, reconciliation, and operations reporting, owning changes from UI to DB.",
        "Built and maintained .NET 8 services with a multi-tier structure (Handlers/MessageTier/BL/DL/DTO) and integrated desktop workflows through REST and WCF/SOAP gateways.",
        "Optimized heavy reporting flows through batching, indexing, stored-procedure refactoring, and execution-plan analysis, improving runtime by about 40% and reducing DB query cost by about 30%.",
        "Handled large search result sets (30k+ rows per search) by chunking queries, pushing filtering and aggregation to SQL, and optimizing in-memory joins.",
    ],
    links: [{ label: "Read the case study", href: H2ALL.caseStudy }],
}

export const EXPERIENCE = [
    {
        company: THUY_NGA.name,
        role: "Freelance Fullstack .NET Developer (Sole Engineer)",
        period: "09/2026 - Present",
        tech: "ASP.NET Core 10 (modular monolith), EF Core 10, SQL Server, Next.js 16, React, TypeScript, Docker, nginx, GitHub Actions",
        achievements: [
            "Delivered a paid production platform end to end (requirements, architecture, code, testing, deployment): public website plus admin CMS/CRM for leads, customers, events, quotations/PDF, and payments; live since Oct 2026.",
            "Backend: race-safe lead conversion, idempotent submissions, version checks, server-side money rules, a transactional email outbox, and ASP.NET Core Identity with 2FA, RBAC, and audit logging.",
            "Frontend: server-rendered public pages with per-page SEO metadata; admin data tables with filters and pagination, validated quotation/payment forms, and a review-then-confirm lead conversion flow.",
            "Released through GitHub Actions CI gates (1,900+ xUnit tests on real SQL Server, 60+ Playwright E2E specs), staging/UAT, and rollback-ready releases; AI-assisted with Claude Code under PR review.",
        ],
        links: THUY_NGA_LINKS,
    },
    H2ALL_JOB,
    {
        company: "FPT Software",
        role: "Junior .NET Core Backend Developer (Petronas - Oil & Gas)",
        period: "06/2022 - 01/2023",
        tech: "ASP.NET Core Web API, SQL Server, Git/TFS, Postman/Swagger",
        achievements: [
            "Maintained and enhanced ASP.NET Core Web API modules and endpoints for CRUD and search workflows, applying validation, logging, and bug fixes for patch delivery and day-to-day backend maintenance.",
            "Worked with BA and QA to clarify requirements, support safe patch releases, and participate in code reviews and API testing with Postman/Swagger.",
        ],
        links: [],
    },
]

export const CERTIFICATES = [
    {
        title: "BSc (Hons) Computing",
        issuer: "University of Greenwich",
        date: "2019 - 2022",
        description: "Undergraduate computing degree covering software, systems, and core engineering foundations.",
        image: "/images/certificates/greenwich-bachelor.png",
        width: 709,
        height: 1024,
    },
    {
        title: "Build ASP.NET Core Web API (.NET 8)",
        issuer: "Udemy, Sameer Saini",
        date: "Apr 2026",
        description:
            "18-hour course covering ASP.NET Core Web API fundamentals, routing, controllers, validation, and backend API structure.",
        image: "/images/certificates/aspnet-core-web-api-udemy-2026.jpg",
        width: 1600,
        height: 1190,
    },
    {
        title: "Responsive Portfolio Website HTML5, CSS3, JavaScript",
        issuer: "Udemy, Cheetah Academy",
        date: "Dec 2025",
        description: "12-hour course on responsive layouts with HTML5, CSS3, and JavaScript.",
        image: "/images/certificates/responsive-portfolio-udemy-2025.jpg",
        width: 1600,
        height: 1190,
    },
]
