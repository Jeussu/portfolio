import type { Metadata } from "next"

import { Certificates } from "@/components/experience/certificates"
import { LinkRow } from "@/components/shared/link-row"
import { PageBody, PageHeader } from "@/components/shared/page-header"
import { TrackStep } from "@/components/shared/track"
import { EXPERIENCE } from "@/lib/data"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
    title: "Experience",
    description:
        "Freelance full-stack production delivery and enterprise ERP/logistics experience, plus education and certifications supporting a backend-focused full-stack .NET profile.",
    path: "/experience",
})

export default function ExperiencePage() {
    return (
        <PageBody>
            <PageHeader
                title="Experience"
                intro="Freelance full-stack production delivery on ASP.NET Core and Next.js, built on enterprise ERP/logistics experience across finance workflows, reporting accuracy, and hybrid services."
            />

            <ol className="mt-12 lg:mt-16">
                {EXPERIENCE.map(({ company, role, period, tech, achievements, links }) => (
                    // The dot of a job that still goes on is filled.
                    <TrackStep
                        key={company}
                        marked={period.endsWith("Present")}
                        className="pb-16 last:pb-0 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:pb-20"
                    >
                        <p className="font-mono text-sm leading-6 text-muted-foreground">{period}</p>
                        <div className="mt-2 max-w-[46rem] wrap-break-word lg:-mt-1.5">
                            <h2 className="text-balance text-title">{company}</h2>
                            <p className="mt-1 font-medium">{role}</p>
                            <p className="mt-3 text-pretty text-sm text-muted-foreground">{tech}</p>
                            <ul className="mt-5 list-disc space-y-3 pl-5 marker:text-muted-foreground">
                                {achievements.map((achievement) => (
                                    <li key={achievement} className="text-pretty">
                                        {achievement}
                                    </li>
                                ))}
                            </ul>
                            {links.length > 0 && <LinkRow links={links} about={company} className="mt-6" />}
                        </div>
                    </TrackStep>
                ))}
            </ol>

            <section aria-labelledby="certificates-heading" className="mt-20 border-t border-border pt-14 lg:mt-28 lg:pt-20">
                <h2 id="certificates-heading" className="text-title">
                    Education and certificates
                </h2>
                <Certificates />
            </section>
        </PageBody>
    )
}
