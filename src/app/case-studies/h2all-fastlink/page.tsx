import type { Metadata } from "next"

import { LayerExplorer, type Layer } from "@/components/case-study/layer-explorer"
import { CaseStudyLayout, Prose, Section, SubSection } from "@/components/case-study/layout"
import { Comparison, PlainList, Rows, StatStrip } from "@/components/case-study/lists"
import { QueryExample } from "@/components/case-study/query-example"
import { TextLink } from "@/components/ui/text-link"
import { THUY_NGA_LINKS } from "@/lib/data"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
    title: "H2ALL / FastLink Case Study",
    description:
        "Flagship case study covering enterprise ERP/logistics work in finance-related reporting, reconciliation, hybrid service flows, and backend-oriented .NET problem solving.",
    path: "/case-studies/h2all-fastlink",
})

const facts = [
    { label: "Role", value: ".NET Developer (ERP/Logistics), HNC International JSC" },
    { label: "Period", value: "02/2023 - Present" },
    { label: "Stack", value: ".NET / C#, WinForms / WPF, WCF + Web API, SQL Server / MySQL" },
    { label: "Source code", value: <TextLink href="#nda">Proprietary, see the NDA note</TextLink> },
]

const sections = [
    { id: "overview", label: "What the system is" },
    { id: "architecture", label: "How it is layered" },
    { id: "scope", label: "What I was responsible for" },
    { id: "reconciliation", label: "One problem in detail" },
    { id: "performance", label: "Performance" },
    { id: "backend-fit", label: "Why it matters for backend" },
]

const businessAreas = [
    "Checkpoint",
    "WareHouse",
    "Finance",
    "DailySales / Pricing",
    "HR",
    "GPS / Dispatch",
    "International Operations",
    "E-commerce",
    "Reporting / BI",
    "Internal Support / Tooling",
]

const layers: [Layer, Layer, Layer, Layer] = [
    {
        name: "WinForms / WPF client",
        role: "The operational screens and the reporting of the platform.",
        work: ["Tracing production logic from the WinForms form down to the database"],
    },
    {
        name: "WCF + Web API + wrappers",
        role: "The service and network layer. Requests reach the business logic through a mix of WCF, Web API, and internal wrappers.",
        work: ["Following requests through the service wrappers", "Hybrid flows where wrappers, DTOs, and data validation all matter"],
    },
    {
        name: "Handler and business logic",
        role: "Validation, workflow rules, and DTO and request handling, including audit, workflow, and history-aware modules.",
        work: [
            "Import fee, debt handoff, and approval workflows",
            "Customs-clearance bulk mail processing",
            "Beginning-balance handling in import debt reports",
        ],
    },
    {
        name: "Data layer and database",
        role: "Reporting queries, reconciliation logic, and SQL-heavy business flows on SQL Server, with MySQL and integration data.",
        work: [
            "Receivables, debt, and revenue reporting",
            "Reconciliation rules and multi-source aggregation",
            "Execution plan review and SQL adjustments",
        ],
    },
]

const problems = [
    {
        term: "Import finance and reporting",
        text: "Receivables, debt, and revenue reporting: detailed import debt reports, beginning-balance logic, and report validation in finance-related flows.",
    },
    {
        term: "Workflow-heavy operations",
        text: "Import fee workflows, debt handoff, the approval workflow for international statement handover, and customs-clearance bulk mail.",
    },
    {
        term: "Data correctness",
        text: "Reconciliation rules, multi-source aggregation, and validation of legacy reporting and business logic.",
    },
    {
        term: "Cross-layer tracing",
        text: "Following production logic from the UI into wrappers, handlers, business logic (BL), data logic (DL), and SQL to find the real source of an issue.",
    },
]

const reconciliation: { cells: [string, string] }[] = [
    {
        cells: [
            "Legacy debt balances and shipment data come from different sources and have to be matched.",
            "Identified the correct business-key relationship between legacy debt-balance data and shipment/reference data.",
        ],
    },
    {
        cells: [
            "Finance works with the result, so the report has to start from the right beginning balance.",
            "Refined beginning-balance handling so prior balances were carried into the report correctly.",
        ],
    },
    {
        cells: [
            "Incomplete keys and edge cases can match records that do not belong together.",
            "Filtered incomplete keys and reconciliation edge cases to reduce incorrect matches across data sources.",
        ],
    },
    {
        cells: [
            "The logic sits in a legacy reporting flow that feeds finance-facing outputs.",
            "Made the reporting logic easier to validate and maintain, which improved confidence in finance-facing outputs.",
        ],
    },
]

const results = [
    {
        value: "30k+",
        label: "Rows",
        text: "Worked on heavy search/report flows where batching and result-set handling were needed to keep production usage stable.",
    },
    {
        value: "~40%",
        label: "Faster Reports",
        text: "Contributed to performance improvements in critical reporting paths used by finance and operations teams.",
    },
    {
        value: "~30%",
        label: "Lower Query Cost",
        text: "Helped reduce expensive query paths through execution plan review, SQL adjustments, and targeted optimization.",
    },
]

const backendRelevance = [
    "Comfortable tracing enterprise request flows from client UI to service wrappers, handlers, business logic, data logic, and database queries.",
    "Strong fit for backend roles that require workflow-heavy business rules, reporting correctness, and SQL-heavy investigation.",
    "Production experience with hybrid service environments where WCF, Web API, wrappers, DTOs, and data validation all matter.",
    "Legacy/desktop background becomes a strength because it comes with real enterprise complexity, not only CRUD examples.",
]

export default function H2AllCaseStudy() {
    return (
        <CaseStudyLayout
            title="H2ALL / FastLink"
            summary="A large, long-lived enterprise ERP that supports logistics operations end to end. I worked on assigned finance, import, reporting, and reconciliation workflows inside it. I did not own the full platform."
            facts={facts}
            sections={sections}
            note={{
                id: "nda",
                title: "NDA note",
                text: "This case study describes system context, architecture direction, assigned work areas, and safe public outcomes without exposing proprietary source code or sensitive business data.",
            }}
            next={{
                href: THUY_NGA_LINKS.caseStudy,
                title: "Thuý Nga Wedding & Event",
                text: "Full ownership of a smaller system: scope, architecture, security, testing, deployment, and production delivery.",
            }}
        >
            <Section id="overview" title="What the system is">
                <Prose>
                    <p>
                        H2ALL / FastLink supports operations, finance, dispatch, reporting, and internal support processes
                        across many parts of a logistics business. It is not a simple CRUD application. It is a
                        workflow-heavy enterprise system with long-lived modules, legacy logic, and many integrations.
                    </p>
                </Prose>
                <SubSection id="platform" title="A modular client-server system">
                    <Prose>
                        <p>
                            The client side is mostly WinForms. Behind it are modular backend and service flows, reporting
                            logic, hybrid communication, and more than one persistence source.
                        </p>
                    </Prose>
                </SubSection>
                <SubSection id="business-context" title="Business areas on the platform">
                    <ul className="mt-4 max-w-[52rem] columns-2 gap-x-6 border-b border-border sm:gap-x-10">
                        {businessAreas.map((area) => (
                            <li key={area} className="break-inside-avoid border-t border-border py-2.5">
                                {area}
                            </li>
                        ))}
                    </ul>
                </SubSection>
            </Section>

            <Section id="architecture" title="How it is layered">
                <Prose>
                    <p>
                        The system follows a layered, modular direction, often described internally through MessageTier,
                        NetworkTier, and DataTier boundaries. Select a layer to see what it does and which of my work
                        reached it.
                    </p>
                </Prose>
                <LayerExplorer layers={layers} />
            </Section>

            <Section id="scope" title="What I was responsible for">
                <Prose>
                    <p>
                        I worked on business-rule-heavy modules and reporting flows where correctness, maintainability, and
                        cross-layer tracing mattered. A large part of the job was following production logic from WinForms
                        screens down to the SQL queries, to validate or improve the result.
                    </p>
                </Prose>
                <SubSection id="problems" title="The problems I worked on">
                    <Rows rows={problems} />
                </SubSection>
            </Section>

            <Section id="reconciliation" title="One problem in detail: reconciling an import debt report">
                <Prose>
                    <p>
                        One representative contribution was improving detailed import debt reporting and beginning-balance
                        reconciliation in a legacy reporting flow.
                    </p>
                </Prose>
                <Comparison columns={["The problem", "What I did"]} rows={reconciliation} />
                <Prose className="mt-6">
                    <p>
                        The low-level mapping details are not public. The public takeaway is stronger cross-source
                        consistency, better beginning-balance correctness, and more maintainable reporting logic.
                    </p>
                </Prose>
            </Section>

            <Section id="performance" title="Performance and data handling">
                <StatStrip stats={results} className="md:grid-cols-3" />
                <Prose className="mt-6">
                    <p>
                        The work was not only about speed. It was equally about business correctness, safe reconciliation,
                        and maintaining trust in finance and report outputs.
                    </p>
                </Prose>
                <div className="mt-14">
                    <h3 className="text-heading">A query change, by example</h3>
                    <Prose>
                        <p>
                            This example shows the kind of change I made: replace a query per row with one set-based query,
                            and write the filter so that an index can answer it.
                        </p>
                    </Prose>
                    <QueryExample />
                </div>
            </Section>

            <Section id="backend-fit" title="Why this matters for a backend role">
                <PlainList items={backendRelevance} />
            </Section>
        </CaseStudyLayout>
    )
}
