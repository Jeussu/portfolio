"use client"

import { useState, type CSSProperties } from "react"

import { buildRail, NodeGlow, Rail } from "@/components/shared/rail"
import { cn } from "@/lib/utils"

const VERTICAL = buildRail({ rows: 4, gap: 20 })
const STEPPED = buildRail({ rows: 4, gap: 36, step: 64 })

export type Layer = { name: string; role: string; work: string[] }

// The layers of a system as radio buttons on the rail. The chosen one shows what it does and what I worked on there.
export function LayerExplorer({ layers }: { layers: [Layer, Layer, Layer, Layer] }) {
    const [current, setCurrent] = useState(0)

    return (
        <div className="mt-8 grid gap-8 xl:grid-cols-[30rem_minmax(0,1fr)] xl:gap-12">
            <fieldset
                style={{ "--progress": current / (layers.length - 1) } as CSSProperties}
                className="relative min-w-0 max-w-[30rem] self-start transition-[--progress] duration-500 ease-out motion-reduce:transition-none"
            >
                <legend className="sr-only">Layer</legend>
                <div className="flex flex-col gap-5 sm:gap-9">
                    {layers.map(({ name }, index) => (
                        <label
                            key={name}
                            style={{ "--depth": index } as CSSProperties}
                            className="relative flex h-14 cursor-pointer items-center rounded-md border border-border bg-card pl-11 pr-4 font-medium transition-colors hover:border-input active:border-foreground has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring sm:ml-[calc(var(--depth)*4rem)] sm:w-[calc(100%-12rem)]"
                        >
                            <input
                                type="radio"
                                name="layer"
                                value={index}
                                checked={index === current}
                                onChange={() => setCurrent(index)}
                                aria-describedby={`layer-${index}`}
                                className="sr-only"
                            />
                            <NodeGlow index={index} depth={current} />
                            <span className="relative">{name}</span>
                        </label>
                    ))}
                </div>
                <Rail layout={VERTICAL} depth={current} className="sm:hidden" />
                <Rail layout={STEPPED} depth={current} className="hidden sm:block" />
            </fieldset>

            {/* Without JavaScript the layers cannot be selected, so all of them are shown. */}
            <div className="space-y-8">
                {layers.map(({ name, role, work }, index) => (
                    <div key={name} className={cn(index !== current && "hidden noscript:block")}>
                        <h3 className="text-heading">{name}</h3>
                        <p id={`layer-${index}`} className="mt-2 text-pretty text-muted-foreground">
                            {role}
                        </p>
                        <p className="mt-5 text-sm text-muted-foreground">What I worked on here</p>
                        <ul className="mt-1.5 border-b border-border">
                            {work.map((item) => (
                                <li key={item} className="border-t border-border py-2.5 text-pretty">
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    )
}
