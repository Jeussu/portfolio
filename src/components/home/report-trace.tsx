import { LayerDiagram } from "@/components/home/layer-diagram"
import { TextLink } from "@/components/ui/text-link"
import { REPORT_TRACE } from "@/lib/data"

export function ReportTrace() {
    const { title, intro, layers, steps, caseStudy } = REPORT_TRACE

    return (
        <section aria-labelledby="report-trace-heading" className="container mx-auto px-4 py-20 lg:py-28">
            <div className="max-w-3xl">
                <h2 id="report-trace-heading" className="text-balance text-title">
                    {title}
                </h2>
                <p className="mt-4 text-pretty text-lead text-muted-foreground">{intro}</p>
            </div>

            <div className="mt-10 lg:mt-6 lg:grid lg:grid-cols-2 lg:gap-16">
                <ol>
                    {steps.map((step, index) => (
                        <li
                            key={step.title}
                            data-step={index}
                            className="border-t border-border py-7 lg:flex lg:min-h-72 lg:flex-col lg:justify-center lg:border-0 lg:py-0"
                        >
                            {/* Wide screens show the layer in the diagram instead. */}
                            <p className="text-sm font-medium text-primary lg:sr-only">
                                {step.layer === "all" ? "The whole path" : layers[step.layer]}
                            </p>
                            <h3 className="mt-1 text-heading lg:mt-0">{step.title}</h3>
                            <p className="mt-2 max-w-[34rem] text-pretty text-muted-foreground lg:text-lead">{step.text}</p>
                        </li>
                    ))}
                </ol>
                <LayerDiagram layers={layers} stepLayers={steps.map(({ layer }) => layer)} />
            </div>

            <p className="mt-6">
                <TextLink href={caseStudy}>Read the H2ALL / FastLink case study</TextLink>
            </p>
        </section>
    )
}
