import type { Metadata } from "next"

import { CopyAddress } from "@/components/contact/copy-address"
import { PlainList, Rows } from "@/components/shared/lists"
import { PageBody, PageHeader } from "@/components/shared/page-header"
import { TextLink } from "@/components/ui/text-link"
import { PROFILE } from "@/lib/data"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
    title: "Contact",
    description:
        "Contact Do The Vinh for Fullstack .NET (backend-focused) opportunities in ERP/logistics, reporting, and workflow-heavy systems.",
    path: "/contact",
})

// "https://www.linkedin.com/in/name" reads as "linkedin.com/in/name".
const shortAddress = (url: string) => url.replace(/^https:\/\/(www\.)?/, "")

const channels = [
    { term: "LinkedIn", text: <TextLink href={PROFILE.linkedin}>{shortAddress(PROFILE.linkedin)}</TextLink> },
    { term: "Phone", text: <TextLink href={`tel:${PROFILE.phone.replaceAll(" ", "")}`}>{PROFILE.phone}</TextLink> },
    { term: "Location", text: PROFILE.location },
    { term: "GitHub", text: <TextLink href={PROFILE.github}>{shortAddress(PROFILE.github)}</TextLink> },
    { term: "Resume", text: <TextLink href={PROFILE.cvLink}>View resume</TextLink> },
]

const bestFit = [
    "Roles where ERP/logistics workflows, finance and reporting logic, and data correctness matter.",
    "Teams that value SQL-heavy investigation, service integration, and maintainable business rules.",
    "Teams that build ASP.NET Core services with React/Next.js frontends, where one engineer can own a feature from database to UI.",
]

export default function ContactPage() {
    return (
        <PageBody>
            <PageHeader title="Contact" intro="Open to full-stack .NET roles with a backend focus." />

            <div className="mt-10 lg:mt-14">
                <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-[clamp(1.375rem,0.55rem+4vw,3rem)] font-semibold leading-tight tracking-tight underline decoration-input decoration-2 underline-offset-[0.2em] transition-colors hover:decoration-primary active:text-foreground/70"
                >
                    {PROFILE.email}
                </a>
                <div className="mt-6">
                    <CopyAddress address={PROFILE.email} />
                </div>
            </div>

            <Rows rows={channels} className="mt-12 lg:mt-16" />

            <section aria-labelledby="fit-heading" className="mt-16 lg:mt-20">
                <h2 id="fit-heading" className="text-title">
                    Best fit
                </h2>
                <PlainList items={bestFit} />
            </section>
        </PageBody>
    )
}
