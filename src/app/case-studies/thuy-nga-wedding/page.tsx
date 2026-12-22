import type { Metadata } from "next"

import { CaseStudyLayout, Prose, Section, SubSection } from "@/components/case-study/layout"
import { Comparison, PlainList, Rows, StatStrip } from "@/components/case-study/lists"
import { QuoteTrace } from "@/components/case-study/quote-trace"
import { Track } from "@/components/case-study/track"
import { Screen, ScreenFrame, WebsiteTransition } from "@/components/shared/screen"
import { TextLink } from "@/components/ui/text-link"
import { SHOWCASE, THUY_NGA_LINKS, type ShowcaseView } from "@/lib/data"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
    title: "Thuý Nga Wedding & Event Case Study",
    description:
        "End-to-end client production delivery: an ASP.NET Core 10 and Next.js 16 platform with CMS, CRM, appointments, quotations with PDF, payment tracking, two-factor authentication, and CI-tested delivery to go-live.",
    path: "/case-studies/thuy-nga-wedding",
})

const { live, showcaseRepo } = THUY_NGA_LINKS

const facts = [
    { label: "Role", value: "Sole engineer, from requirements and architecture to deployment and go-live" },
    { label: "Go-live", value: "22 October 2026, after milestones M0–M11 in September and October 2026" },
    { label: "Stack", value: "ASP.NET Core 10, EF Core 10, SQL Server, Next.js 16, React 19, TypeScript" },
    {
        label: "Links",
        value: (
            <>
                <span className="flex flex-wrap gap-x-5 gap-y-1">
                    <TextLink href={live}>Live site</TextLink>
                    {showcaseRepo && <TextLink href={showcaseRepo}>Showcase repository</TextLink>}
                </span>
                <span className="mt-1.5 block text-sm text-muted-foreground">
                    {showcaseRepo
                        ? "The production source code is private. The repository is a documentation-only case study."
                        : "The production source code is private. A public showcase repository is in preparation."}
                </span>
            </>
        ),
    },
]

const sections = [
    { id: "overview", label: "The outcome" },
    { id: "capabilities", label: "What it does" },
    { id: "architecture", label: "How it is built" },
    { id: "engineering", label: "Backend engineering" },
    { id: "security", label: "Security and reliability" },
    { id: "decisions", label: "Decisions and trade-offs" },
    { id: "testing", label: "Testing and CI" },
    { id: "delivery", label: "Delivery" },
    { id: "lessons", label: "Lessons learned" },
]

const objectives = [
    "Present the business's services and completed work in a fast, mobile-first Vietnamese website the business can maintain itself.",
    "Capture quote and consultation requests safely and route them into one admin workflow.",
    "Follow every deal from lead to customer, event, appointments, quotation, and payments, with an audit trail.",
    "Go live with a system that is secure by default, tested end to end, and operable by a very small team.",
]

// Capabilities that a screen from the showcase on the home page proves.
const shownCapabilities: { title: string; text: string; view: ShowcaseView["id"] }[] = [
    {
        title: "Lead CRM",
        text: "Quote and consultation requests land in one inbox with a status workflow, an append-only activity timeline, duplicate-phone warnings, and notifications.",
        view: "leads",
    },
    {
        title: "Quotations and PDF",
        text: "Line items, discount, and an optional required deposit, with yearly numbering, a status workflow, and an on-demand PDF with Vietnamese typography.",
        view: "quotations",
    },
    {
        title: "Payment tracking",
        text: "Records payments already received against an accepted quotation. The remaining balance is always derived, never stored.",
        view: "payments",
    },
    {
        title: "Customers, events, and appointments",
        text: "Explicit lead-to-customer conversion, an event lifecycle, consultations and site surveys, and a month calendar of scheduled work.",
        view: "calendar",
    },
]

const otherCapabilities = [
    {
        title: "Public website and CMS",
        text: "Services, completed projects with photo albums, guides, testimonials with recorded consent, contact, privacy policy, and SEO with structured data. Services, projects, guides, testimonials, and site content are managed from the CMS.",
    },
    {
        title: "Administration and audit",
        text: "System and business admin roles, authenticator-app two-factor authentication, account management, and an audit log.",
    },
]

const quoteRequest = [
    { title: "The customer submits the form", text: "It is a page of the public Next.js site." },
    {
        title: "The API receives it",
        text: "On the same origin as the website, behind rate limiting and bot protection.",
    },
    {
        title: "A repeat creates no second lead",
        text: "The submission is idempotent, so the same request can arrive twice without harm.",
    },
    {
        title: "Lead and e-mail are saved together",
        text: "One transaction holds the lead and the notification e-mail.",
        thenLater: true,
    },
    {
        title: "E-mail goes out in the background",
        text: "It is delivered at least once and carries no customer data.",
    },
]

const projects = [
    { term: "Api", text: "HTTP host, controllers, authentication, and authorization." },
    { term: "Core", text: "Domain models and business rules, with no project dependencies." },
    { term: "Infrastructure", text: "EF Core persistence, media, PDF, bot protection, and e-mail." },
]

const stack = [
    { term: "Backend", text: "ASP.NET Core 10 Web API, EF Core\u00a010, ASP.NET Core Identity + 2FA, QuestPDF, MailKit" },
    { term: "Frontend", text: "Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS" },
    {
        term: "Data and services",
        text: "SQL Server, Cloudinary (media), Cloudflare Turnstile, GA4 (consent-gated, off at launch)",
    },
    {
        term: "Quality and delivery",
        text: "xUnit, Node.js test runner, Playwright, GitHub Actions, Docker Compose, nginx",
    },
]

const engineering = [
    {
        term: "Correct under concurrency",
        text: "Exactly-once lead conversion with a race-safe duplicate check, idempotent public submissions, and version checks on quotations and payments.",
    },
    {
        term: "Money rules on the server",
        text: "Totals, discounts, and deposits in whole đồng. Payments only against an accepted quotation and never beyond its total.",
    },
    {
        term: "Append-only history",
        text: "Lead activity timelines, cancel-and-re-record payments, and an audit log with sanitized metadata.",
    },
    {
        term: "Documents and media",
        text: "On-demand quotation PDFs with embedded Vietnamese fonts. Public media is stored without embedded metadata.",
    },
    {
        term: "Safe test infrastructure",
        text: "A generated database per test run behind a guard that fails closed before touching any other database.",
    },
]

const securityPractices = [
    "Authenticator-app two-factor authentication, mandatory for the system administrator",
    "Deny-by-default authorization, verified by an automated sweep of every endpoint",
    "Antiforgery tokens, bot protection on public forms, and rate limiting",
    "Content-Security-Policy with a per-request nonce and a stricter admin policy",
    "Private images streamed only to signed-in administrators",
    "Consent-gated analytics (off at launch), click-to-load video, and a privacy policy",
]

const reliabilityPractices = [
    "Idempotent public submissions and version checks on quotations and payments",
    "CI check that database migrations match the model",
    "Pinned toolchain, locked restores, and NuGet\u00a0/ npm vulnerability audits",
    "Migration and backup/restore procedures rehearsed before go-live",
    "Staging with user acceptance testing and a protected production preview",
    "Releases identified by exact commit, with the previous release kept for rollback",
]

const decisions: { title: string; cells: [string, string] }[] = [
    {
        title: "Modular monolith, not microservices",
        cells: [
            "One business, related workflows, and transactions that span modules.",
            "No per-module scaling. Clear Api\u00a0/ Core\u00a0/ Infrastructure boundaries keep a later split possible.",
        ],
    },
    {
        title: "Same-origin cookie authentication",
        cells: [
            "HttpOnly cookies, antiforgery tokens, and no cross-origin access to configure.",
            "Clients must handle antiforgery tokens, and the reverse proxy must route the API path.",
        ],
    },
    {
        title: "Server-side money, derived balances",
        cells: [
            "Whole-đồng amounts computed by the server. Balances are calculated on read, so they cannot drift.",
            "A small amount of computation on every read.",
        ],
    },
    {
        title: "Append-only payments",
        cells: [
            "Payments are cancelled and re-recorded instead of edited or deleted, keeping a complete history.",
            "Corrections take two steps.",
        ],
    },
    {
        title: "Transactional outbox, no broker",
        cells: [
            "Notification e-mails are staged with the request and delivered in the background without operating a broker.",
            "At-least-once delivery. A stable message identifier mitigates duplicates.",
        ],
    },
    {
        title: "Fail-closed configuration",
        cells: [
            "Outside development the API refuses to start with development switches or missing settings, and the web app refuses to build without its required settings.",
            "Stricter, more explicit deployments.",
        ],
    },
]

const testInventory = [
    {
        value: "265",
        label: "Backend test-project files",
        text: "96 unit and 169 integration C# files, including shared test infrastructure",
    },
    { value: "~1,950", label: "xUnit test methods", text: "Facts and theories; theories run several cases" },
    { value: "57", label: "Frontend unit-test files", text: "Run with the Node.js test runner" },
    { value: "60", label: "Playwright specs", text: "Desktop 1440 px and phone 375 / 360 px journeys" },
]

const ciSteps = [
    { text: "Locked restore, build, migration check, and vulnerability audit" },
    { text: "Unit and integration tests on a throwaway SQL Server" },
    { text: "Lint, typecheck, unit tests, and production build" },
    { text: "Playwright journeys against the real API" },
    { text: "Merge only on green CI for the exact commit", marked: true },
]

const milestones = [
    { code: "M0", text: "Platform foundation and technical spikes" },
    { code: "M1", text: "Authentication, 2FA, and admin shell" },
    { code: "M2", text: "Services and basic CMS" },
    { code: "M3", text: "Portfolio and media" },
    { code: "M4", text: "Public website and SEO foundations" },
    { code: "M5", text: "Quote requests and lead CRM" },
    { code: "M6", text: "Customers, events, appointments, and calendar" },
    { code: "M7", text: "Quotations, pricing, and PDF" },
    { code: "M8", text: "Payment tracking and remaining balance" },
    { code: "M9", text: "Notifications, e-mail, and SEO completion" },
    { code: "M10", text: "Security hardening, staging, and UAT" },
    { code: "M11", text: "Production readiness and go-live" },
]

const pathToProduction = [
    { text: "Security hardening" },
    { text: "Production-like staging with user acceptance testing" },
    { text: "Business acceptance by the client" },
    { text: "Protected preview of the production site" },
    { text: "Public go-live on 22 October 2026", marked: true },
    { text: "Next.js security update in production the next day" },
]

const lessons = [
    "Out-of-scope lists matter as much as scope: writing down what each milestone would not do (for example, no payment gateway) kept delivery focused.",
    "An application that refuses to start without its required settings turns a configuration checklist into an automated gate.",
    "Concurrency, idempotency, and money rules are best proven against a real database rather than mocks.",
    "Privacy work needs lead time: consent, data-protection procedures, and the privacy policy had to be ready before launch.",
]

const getView = (id: ShowcaseView["id"]) => {
    const view = SHOWCASE.views.find((candidate) => candidate.id === id)
    if (!view) throw new Error(`No showcase view "${id}"`)
    return view
}

export default function ThuyNgaCaseStudy() {
    return (
        <CaseStudyLayout
            title="Thuý Nga Wedding & Event"
            summary="A production platform for a wedding and event decoration business in Hanoi: a public Vietnamese website plus an internal CMS and CRM that follows each deal from first enquiry to a completed event."
            facts={facts}
            image={
                <WebsiteTransition>
                    <ScreenFrame>
                        <Screen id="website" alt={getView("website").alt} />
                    </ScreenFrame>
                </WebsiteTransition>
            }
            sections={sections}
            note={{
                id: "confidentiality",
                title: "Confidentiality",
                text: "The production source code is private. This case study describes product scope, architecture, and engineering practice without exposing source code, client data, credentials, or infrastructure details. The business name, brand, and website belong to the client.",
            }}
            next={{
                href: "/case-studies/h2all-fastlink",
                title: "H2ALL / FastLink",
                text: "Assigned work inside a large enterprise platform: reporting, reconciliation, and tracing from WinForms to SQL.",
            }}
        >
            <Section id="overview" title="The outcome">
                <Prose>
                    <p>
                        I delivered this platform end to end for a real client: product scope, architecture, backend and
                        frontend implementation, security, testing, deployment, and go-live. It started from an empty
                        repository and ended in a public production release.
                    </p>
                    <p>
                        <TextLink href="/case-studies/h2all-fastlink" className="pointer-coarse:min-h-0">
                            H2ALL / FastLink
                        </TextLink>{" "}
                        shows assigned work inside a large enterprise platform. Thuý Nga shows full ownership of a smaller system.
                    </p>
                </Prose>
                <SubSection id="objectives" title="What it had to achieve">
                    <PlainList items={objectives} />
                </SubSection>
            </Section>

            <Section id="capabilities" title="What it does">
                <ul className="mt-6 border-b border-border [&>li]:grid [&>li]:gap-x-10 [&>li]:border-t [&>li]:border-border [&>li]:py-8 [&>li]:xl:grid-cols-[17rem_minmax(0,1fr)]">
                    {shownCapabilities.map(({ title, text, view }) => {
                        const { alt, demoData } = getView(view)
                        return (
                            <li key={title} className="gap-y-5">
                                <div className="max-w-[42rem]">
                                    <h3 className="text-heading">{title}</h3>
                                    <p className="mt-2 text-pretty text-muted-foreground">{text}</p>
                                </div>
                                <figure>
                                    <ScreenFrame>
                                        <Screen
                                            id={view}
                                            alt={alt}
                                            sizes="(min-width: 96rem) 57rem, (min-width: 80rem) 42rem, 46rem"
                                        />
                                    </ScreenFrame>
                                    {demoData && (
                                        <figcaption className="mt-2.5 text-sm text-muted-foreground">Demo data</figcaption>
                                    )}
                                </figure>
                            </li>
                        )
                    })}
                    {otherCapabilities.map(({ title, text }) => (
                        <li key={title} className="gap-y-2">
                            <h3 className="text-heading">{title}</h3>
                            <p className="max-w-[42rem] text-pretty text-muted-foreground">{text}</p>
                        </li>
                    ))}
                </ul>
                <Prose className="mt-6">
                    <p>
                        Deliberately out of scope: online payments, invoicing and accounting, a customer portal, and messages
                        to customers.
                    </p>
                </Prose>
            </Section>

            <Section id="architecture" title="How it is built">
                <Prose>
                    <p>
                        A modular monolith: one ASP.NET Core API split into Api, Core, and Infrastructure projects with a
                        strict dependency direction, and a Next.js application that serves both the public website and the
                        admin.
                    </p>
                </Prose>
                <div className="mt-12">
                    <h3 className="text-heading">What happens when a customer asks for a quote?</h3>
                    <QuoteTrace steps={quoteRequest} />
                </div>
                <div className="mt-12">
                    <h3 className="text-heading">The three projects of the API</h3>
                    <Rows rows={projects} />
                    <Prose className="mt-6">
                        <p>
                            Everything runs in containers behind a reverse proxy that terminates TLS and sets security headers.
                            Public images and video come from a media CDN, and e-mail leaves through an SMTP relay.
                        </p>
                        <p className="text-sm text-muted-foreground">
                            This is an abstracted view. Hostnames, network layout, hosting provider, and operational details are
                            intentionally omitted.
                        </p>
                    </Prose>
                </div>
                <SubSection id="stack" title="Technology stack">
                    <Rows rows={stack} />
                </SubSection>
            </Section>

            <Section id="engineering" title="Backend engineering">
                <Rows rows={engineering} />
            </Section>

            <Section id="security" title="Security and reliability">
                <div className="mt-6 grid gap-x-10 gap-y-10 xl:grid-cols-2">
                    <div>
                        <h3 className="text-heading">Security and privacy</h3>
                        <PlainList items={securityPractices} />
                    </div>
                    <div>
                        <h3 className="text-heading">Reliability and delivery</h3>
                        <PlainList items={reliabilityPractices} />
                    </div>
                </div>
                <p className="mt-6 max-w-[42rem] text-pretty text-sm text-muted-foreground">
                    This section describes practices, not configuration. Thresholds, allow-lists, hostnames, and operational
                    procedures are intentionally left out.
                </p>
            </Section>

            <Section id="decisions" title="Decisions and trade-offs">
                <Comparison columns={["Why", "Trade-off"]} rows={decisions} />
            </Section>

            <Section id="testing" title="Testing and CI">
                <StatStrip stats={testInventory} className="sm:grid-cols-2 xl:grid-cols-4" />
                <p className="mt-4 max-w-[42rem] text-pretty text-sm text-muted-foreground">
                    Test inventory at the production release: counts of test files and test methods, not executions.
                </p>
                <div className="mt-12">
                    <h3 className="text-heading">Every pull request goes through five steps</h3>
                    <Track items={ciSteps} inline className="mt-6" />
                    <Prose className="mt-6">
                        <p>
                            GitHub Actions runs with actions pinned to full commit SHAs and a read-only token. CI stores no
                            secrets and performs no deployment. Releasing is a separate, approved step.
                        </p>
                    </Prose>
                </div>
            </Section>

            <Section id="delivery" title="Delivery">
                <Prose>
                    <p>
                        A foundation milestone and eleven delivery milestones, ending with security hardening, staging and
                        user acceptance testing, business acceptance, and go-live.
                    </p>
                </Prose>
                <div className="mt-8 grid gap-x-10 gap-y-12 xl:grid-cols-2">
                    <div>
                        <h3 className="text-heading">Milestones</h3>
                        <Track items={milestones} className="mt-5" />
                    </div>
                    <div>
                        <h3 className="text-heading">Path to production</h3>
                        <Track items={pathToProduction} className="mt-5" />
                    </div>
                </div>
            </Section>

            <Section id="lessons" title="Lessons learned">
                <PlainList items={lessons} />
                <Prose className="mt-6">
                    <p>
                        Development was supported by Claude Code, with independent AI-assisted technical reviews. Project
                        decisions, manual QA, release approvals, and final acceptance remained under human ownership.
                    </p>
                </Prose>
            </Section>
        </CaseStudyLayout>
    )
}
