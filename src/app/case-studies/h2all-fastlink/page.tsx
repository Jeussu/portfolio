import type { Metadata } from "next"

import { LayerExplorer, type Layer } from "@/components/case-study/layer-explorer"
import { CaseStudyLayout, Prose, Section, SubSection } from "@/components/case-study/layout"
import { Comparison, PlainList, Rows, StatStrip } from "@/components/shared/lists"
import { QueryExample } from "@/components/case-study/query-example"
import { TrackStep } from "@/components/shared/track"
import { TextLink } from "@/components/ui/text-link"
import { H2ALL, H2ALL_JOB, THUY_NGA } from "@/lib/data"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
    title: "H2ALL / FastLink Case Study",
    description:
        "Flagship case study covering enterprise ERP/logistics work in finance-related reporting, reconciliation, hybrid service flows, and backend-oriented .NET problem solving.",
    path: H2ALL.caseStudy,
    ownImage: true,
})

const facts = [
    { label: "Role", value: `${H2ALL_JOB.role}, ${H2ALL_JOB.company}` },
    { label: "Period", value: H2ALL_JOB.period },
    { label: "Stack", value: H2ALL.stack },
    { label: "Source code", value: <TextLink href="#nda">Proprietary, see the NDA note</TextLink> },
]

const sections = [
    { id: "overview", label: "What the system is" },
    { id: "architecture", label: "How it is layered" },
    { id: "scope", label: "What I was responsible for" },
    { id: "reconciliation", label: "One problem in detail" },
    { id: "performance", label: "Performance" },
    { id: "backend-fit", label: "What carries over" },
]

const businessAreas = [
    "Checkpoints and parcel tracking",
    "Warehouse",
    "Finance",
    "Pricing and daily sales",
    "HR",
    "GPS and dispatch",
    "International operations",
    "E-commerce",
    "Reporting and BI",
    "Internal tooling",
]

const layers: [Layer, Layer, Layer, Layer] = [
    {
        name: H2ALL.layers[0],
        role: "The operational screens and the reporting of the platform.",
        work: ["Tracing production logic from the WinForms form down to the database"],
    },
    {
        name: H2ALL.layers[1],
        role: "On the client, a network wrapper sends a typed request. On the server, a gateway passes it to the handler for that request type. WCF, Web API, and internal wrappers are in use side by side.",
        work: ["Following requests through the service wrappers", "Hybrid flows where wrappers, DTOs, and data validation all matter"],
    },
    {
        name: H2ALL.layers[2],
        role: "Validation, workflow rules, and DTO and request handling, including audit, workflow, and history-aware modules.",
        work: [
            "Import fee, debt handoff, and approval workflows",
            "Customs-clearance bulk mail processing",
            "Beginning-balance handling in import debt reports",
        ],
    },
    {
        name: H2ALL.layers[3],
        role: "Reporting queries, reconciliation logic, and SQL-heavy business flows on SQL Server, with MySQL and integration data.",
        work: [
            "Receivables, debt, and revenue reporting",
            "Reconciliation rules and multi-source aggregation",
            "Execution plan review and SQL adjustments",
        ],
    },
]

// In the order an inbound shipment passes them.
const inboundSteps = [
    {
        title: "Customs clearance",
        text: "The clearance email for each inbound order: updating the data, uploading the files, and sending the emails in bulk.",
    },
    {
        title: "Import fee statement",
        text: "The statement of fees for an inbound shipment: its states, adjustment requests, and sending it on to debt collection.",
    },
    {
        title: "Statement handover",
        text: "The approval of international statements before finance takes them over, with rules that depend on the type of revenue.",
    },
    {
        title: "Import debt report",
        text: "What customers owe per closing month, including the balance carried over from earlier months.",
    },
    {
        title: "Import revenue summary",
        text: "I refactored the logic of this report and checked it against the business rules.",
    },
]

const needs = [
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
            "Found the business key that really connects them: customer and shipment reference together. One field alone was not enough.",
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
        label: "Rows handled reliably",
        text: "Worked on heavy search/report flows where batching and result-set handling were needed to keep production usage stable.",
    },
    {
        value: "~40%",
        label: "Faster reports",
        text: "Contributed to performance improvements in critical reporting paths used by finance and operations teams.",
    },
    {
        value: "~30%",
        label: "Lower query cost",
        text: "Helped reduce expensive query paths through execution plan review, SQL adjustments, and targeted optimization.",
    },
]

const backendRelevance = [
    "Tracing enterprise request flows from the client UI to service wrappers, handlers, business logic, data logic, and database queries.",
    "Working with workflow-heavy business rules, reporting correctness, and SQL-heavy investigation.",
    "Production experience with hybrid service environments where WCF, Web API, wrappers, DTOs, and data validation all matter.",
    "A legacy and desktop background with real enterprise complexity, not only CRUD examples.",
]

export default function H2AllCaseStudy() {
    return (
        <CaseStudyLayout
            title={H2ALL.name}
            summary="A large, long-lived enterprise ERP that supports logistics operations end to end. I worked on assigned finance, import, reporting, and reconciliation workflows inside it. I did not own the full platform."
            facts={facts}
            sections={sections}
            note={{
                id: "nda",
                title: "NDA note",
                text: "This case study describes system context, architecture direction, assigned work areas, and safe public outcomes without exposing proprietary source code or sensitive business data.",
            }}
            next={THUY_NGA}
        >
            <Section id="overview" title="What the system is">
                <Prose>
                    <p>
                        H2ALL / FastLink runs the daily work of an express delivery and logistics company: receiving and
                        tracking parcels, warehousing, international shipments and customs, pricing, billing, debt
                        collection, HR, and reporting. It is not a simple CRUD application but a workflow-heavy enterprise
                        system with long-lived modules, legacy logic, and many integrations.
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
                    <Prose className="mt-6">
                        <p>
                            My work was mainly in finance and international inbound shipments, and in the reports around them.
                            The other areas are context.
                        </p>
                    </Prose>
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
                <SubSection id="inbound-process" title="Where my work sits in the inbound process">
                    <Prose>
                        <p>
                            An inbound international shipment moves from customs through fees and approval to the finance
                            reports. I worked on these five points of that path, not on the whole of it.
                        </p>
                    </Prose>
                    <ol className="mt-6 max-w-[42rem]">
                        {inboundSteps.map(({ title, text }) => (
                            <TrackStep key={title} className="pb-6 last:pb-0">
                                <p className="font-medium">{title}</p>
                                <p className="mt-1 text-pretty text-muted-foreground">{text}</p>
                            </TrackStep>
                        ))}
                    </ol>
                </SubSection>
                <SubSection id="problems" title="What the work needed">
                    <Rows rows={needs} />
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
                        The low-level mapping details are not public. The result is stronger cross-source consistency,
                        better beginning-balance correctness, and more maintainable reporting logic.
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
                            This example shows the techniques behind that work: pushing filtering and aggregation into SQL,
                            and indexing for the query. Both versions match debt by customer and reference together.
                        </p>
                    </Prose>
                    <QueryExample />
                </div>
            </Section>

            <Section id="backend-fit" title="What carries over to other backend work">
                <PlainList items={backendRelevance} />
            </Section>
        </CaseStudyLayout>
    )
}
