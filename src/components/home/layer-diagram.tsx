"use client"

import { useEffect, useRef, useState } from "react"

import { LayerPath } from "@/components/shared/layer-path"
import { observeReached } from "@/lib/reached"

type LayerDiagramProps = {
    layers: string[]
    // For each step: the index of its layer, or "all".
    stepLayers: (number | "all")[]
}

// Stays in view next to the steps and lights the layer of the last step that reached the middle of the screen.
export function LayerDiagram({ layers, stepLayers }: LayerDiagramProps) {
    const ref = useRef<HTMLDivElement>(null)
    const [step, setStep] = useState(0)

    useEffect(() => {
        const steps = ref.current?.closest("section")?.querySelectorAll("[data-step]")
        if (!steps) return

        return observeReached(steps, "50%", (count) => setStep(Math.max(count - 1, 0)))
    }, [])

    const layer = stepLayers[step]

    return (
        <div ref={ref} className="hidden lg:block">
            <LayerPath
                layers={layers}
                depth={layer === "all" ? layers.length - 1 : layer}
                all={layer === "all"}
                className="sticky top-[calc(50vh-10.375rem)]"
            />
        </div>
    )
}
