import type { CSSProperties } from "react"

import { buildRail, NodeGlow, Rail } from "@/components/shared/rail"
import { cn } from "@/lib/utils"

const VERTICAL = buildRail({ rows: 4, gap: 20 })
const STEPPED = buildRail({ rows: 4, gap: 36, step: 64 })

type LayerPathProps = {
    // Four names, from the client down.
    layers: string[]
    // Index of the deepest layer the request has reached.
    depth: number
    // Lights every layer in full, for the whole path.
    all?: boolean
    // The last node does not exist.
    lastMissing?: boolean
    className?: string
}

// A picture of a request on its way through four layers. What it shows has to be in the text next to it as well.
export function LayerPath({ layers, depth, all = false, lastMissing = false, className }: LayerPathProps) {
    return (
        <div
            aria-hidden
            style={{ "--progress": depth / (layers.length - 1) } as CSSProperties}
            className={cn(
                "relative flex flex-col gap-5 transition-[--progress] duration-500 ease-out motion-reduce:transition-none sm:gap-9",
                className
            )}
        >
            {layers.map((name, index) => (
                <div
                    key={name}
                    style={{ "--depth": index } as CSSProperties}
                    className={cn(
                        "relative flex h-14 items-center rounded-md border border-border bg-card pl-11 pr-4 font-medium sm:ml-[calc(var(--depth)*4rem)] sm:w-[calc(100%-12rem)]",
                        lastMissing && index === layers.length - 1 && "border-dashed border-input text-muted-foreground"
                    )}
                >
                    <NodeGlow index={index} depth={depth} all={all} />
                    <span className="relative">{name}</span>
                </div>
            ))}
            <Rail layout={VERTICAL} depth={depth} className="sm:hidden" />
            <Rail layout={STEPPED} depth={depth} className="hidden sm:block" />
        </div>
    )
}
