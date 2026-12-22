import type { Metadata } from "next"

import { Feature, FEATURE_VISUAL_WIDTH } from "@/components/shared/feature"
import { LinkRow } from "@/components/shared/link-row"
import { Facts } from "@/components/shared/lists"
import { PageBody, PageHeader } from "@/components/shared/page-header"
import { ProjectRows } from "@/components/shared/project-rows"
import { WebsiteScreen } from "@/components/shared/screen"
import { TextLink } from "@/components/ui/text-link"
import { H2ALL, H2ALL_JOB, PROJECTS, THUY_NGA, THUY_NGA_LINKS } from "@/lib/data"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
    title: "Projects",
    description:
        "Selected projects led by an end-to-end client production delivery (Thuý Nga Wedding & Event), plus public .NET projects, portfolio engineering, and capstone work.",
    path: "/projects",
})

export default function ProjectsPage() {
    return (
        <PageBody>
            <PageHeader
                title="Projects"
                intro="Production work comes first, followed by practice projects, this website, and my capstone."
            />

            <div className="mt-10 lg:mt-14">
                <Feature title={THUY_NGA.name} visual={<WebsiteScreen sizes={FEATURE_VISUAL_WIDTH} />}>
                    <p className="mt-4 text-pretty">{THUY_NGA.summary}</p>
                    <p className="mt-3 text-pretty text-sm text-muted-foreground">{THUY_NGA.stack}</p>
                    <LinkRow links={THUY_NGA_LINKS} about={THUY_NGA.name} className="mt-5" />
                    <p className="mt-3 text-pretty text-sm text-muted-foreground">{THUY_NGA.sourceNote}</p>
                </Feature>

                <article className="grid gap-x-12 gap-y-6 border-t border-border py-10 md:grid-cols-[minmax(0,1fr)_20rem] lg:grid-cols-[minmax(0,1fr)_24rem]">
                    <div>
                        <h2 className="text-title">{H2ALL.name}</h2>
                        <p className="mt-4 max-w-[42rem] text-pretty">{H2ALL.summary}</p>
                        <p className="mt-3 text-sm text-muted-foreground">{H2ALL.stack}</p>
                        <p className="mt-5">
                            <TextLink href={H2ALL.caseStudy}>
                                Read the case study<span className="sr-only"> of {H2ALL.name}</span>
                            </TextLink>
                        </p>
                    </div>
                    <Facts
                        facts={[
                            { label: "Employer", value: H2ALL_JOB.company },
                            { label: "Role", value: H2ALL_JOB.role },
                            { label: "Period", value: H2ALL_JOB.period },
                        ]}
                    />
                </article>
            </div>

            <ProjectRows projects={PROJECTS} heading="h2" />
        </PageBody>
    )
}
