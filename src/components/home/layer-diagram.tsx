"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"

import { buildRail, NodeGlow, Rail } from "@/components/home/rail"

type LayerDiagramProps = {
    layers: string[]
    // For each step: the index of its layer, or "all".
    stepLayers: (number | "all")[]
}

// Stays in view next to the steps and lights the layer of the step that is at the middle of the screen.
export function LayerDiagram({ layers, stepLayers }: LayerDiagramProps) {
    const ref = useRef<HTMLDivElement>(null)
    const [step, setStep] = useState(0)

    useEffect(() => {
        const steps = ref.current?.closest("section")?.querySelectorAll<HTMLElement>("[data-step]")
        if (!steps) return

        // The observed area is a single line across the middle of the screen, so one step at most is on it.
        const observer = new IntersectionObserver(
            (entries) => {
                // During fast scrolling one call can report several steps, oldest first.
                for (const { isIntersecting, target } of entries) {
                    if (isIntersecting) setStep(Number((target as HTMLElement).dataset.step))
                }
            },
            { rootMargin: "-50% 0px" }
        )
        steps.forEach((element) => observer.observe(element))
        return () => observer.disconnect()
    }, [])

    const last = layers.length - 1
    const layer = stepLayers[step]
    const depth = layer === "all" ? last : layer
    const rail = buildRail({ rows: layers.length, gap: 36, step: 64 })

    return (
        // The steps name their layer in text, so assistive technology does not need the diagram.
        <div aria-hidden className="hidden lg:block">
            <div
                ref={ref}
                style={{ "--progress": depth / last } as CSSProperties}
                className="sticky top-[calc(50vh-10.375rem)] transition-[--progress] duration-500 ease-out motion-reduce:transition-none"
            >
                <div className="flex flex-col gap-9">
                    {layers.map((name, index) => (
                        <div
                            key={name}
                            style={{ "--depth": index } as CSSProperties}
                            className="relative ml-[calc(var(--depth)*4rem)] flex h-14 w-[calc(100%-12rem)] items-center rounded-md border border-border bg-card pl-11 pr-4 font-medium"
                        >
                            <NodeGlow index={index} depth={depth} all={layer === "all"} />
                            <span className="relative">{name}</span>
                        </div>
                    ))}
                </div>
                <Rail layout={rail} depth={depth} />
            </div>
        </div>
    )
}
