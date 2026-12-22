import type { Metadata } from "next"

import { Feature, FEATURE_VISUAL_WIDTH } from "@/components/shared/feature"
import { LayerPath } from "@/components/shared/layer-path"
import { PageBody, PageHeader } from "@/components/shared/page-header"
import { WebsiteScreen } from "@/components/shared/screen"
import { TextLink } from "@/components/ui/text-link"
import { H2ALL, THUY_NGA } from "@/lib/data"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
    title: "Case Studies",
    description:
        "Case studies covering enterprise ERP/logistics work on H2ALL / FastLink and the end-to-end production delivery of the Thuý Nga Wedding & Event platform.",
    path: "/case-studies",
})

const caseStudies = [
    { ...THUY_NGA, visual: <WebsiteScreen sizes={FEATURE_VISUAL_WIDTH} priority /> },
    { ...H2ALL, visual: <LayerPath layers={H2ALL.layers} depth={H2ALL.layers.length - 1} all className="max-w-[44rem]" /> },
]

export default function CaseStudiesPage() {
    return (
        <PageBody>
            <PageHeader
                title="Case studies"
                intro="Two views of production work: a client system I owned from requirements to go-live, and assigned modules inside a large enterprise platform."
            />
            <div className="mt-10 lg:mt-14">
                {caseStudies.map(({ name, ownership, caseStudy, visual }) => (
                    <Feature key={name} title={name} visual={visual}>
                        <p className="mt-4 max-w-[42rem] text-pretty text-lead text-muted-foreground">{ownership}</p>
                        <p className="mt-5">
                            <TextLink href={caseStudy}>
                                Read the case study<span className="sr-only"> of {name}</span>
                            </TextLink>
                        </p>
                    </Feature>
                ))}
            </div>
        </PageBody>
    )
}
