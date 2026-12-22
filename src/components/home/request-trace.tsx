"use client"

import Link from "next/link"
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react"

import { Button } from "@/components/ui/button"
import { TRACE_SYSTEMS } from "@/lib/data"
import { tween } from "@/lib/tween"
import { cn } from "@/lib/utils"

const LAST = 3

// One round trip in node units: down to the database and back, with a short stop at every node.
const STOPS = [0, 1, 2, 3, 2, 1, 0]
const STOP_MS = 150
const HOP_MS = 400
const LEG_MS = STOP_MS + HOP_MS
const ROUND_TRIP_MS = LEG_MS * (STOPS.length - 1)

// A node counts as reached slightly before the pulse is centred on its dot.
const REACH = 0.12
const REDUCED_MOTION_HOLD_MS = 2400

type Trace = {
    // "static" highlights the whole path at once for visitors who prefer reduced motion.
    mode: "idle" | "travelling" | "static"
    // Deepest node holding the request. Shallower nodes stay lit, because they are waiting for its response.
    depth: number
}
const IDLE: Trace = { mode: "idle", depth: -1 }

export function RequestTrace() {
    const [systemId, setSystemId] = useState(TRACE_SYSTEMS[0].id)
    const [selected, setSelected] = useState(0)
    const [trace, setTrace] = useState(IDLE)
    const [announcement, setAnnouncement] = useState("")

    const stageRef = useRef<HTMLDivElement>(null)
    const stopRef = useRef<(() => void) | null>(null)
    const hasPlayedRef = useRef(false)

    const system = TRACE_SYSTEMS.find(({ id }) => id === systemId) ?? TRACE_SYSTEMS[0]

    const stop = useCallback(() => {
        stopRef.current?.()
        stopRef.current = null
    }, [])

    const play = useCallback(
        (onDone?: () => void) => {
            const stage = stageRef.current
            if (!stage) return

            stop()
            hasPlayedRef.current = true

            const finish = () => {
                stopRef.current = null
                setTrace(IDLE)
                onDone?.()
            }

            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                stage.style.setProperty("--progress", "1")
                setTrace({ mode: "static", depth: LAST })
                const timer = setTimeout(finish, REDUCED_MOTION_HOLD_MS)
                stopRef.current = () => clearTimeout(timer)
                return
            }

            stage.style.setProperty("--progress", "0")
            setTrace({ mode: "travelling", depth: 0 })
            stopRef.current = tween(
                ROUND_TRIP_MS,
                (progress) => {
                    const position = positionAt(progress * ROUND_TRIP_MS)
                    stage.style.setProperty("--progress", String(position / LAST))
                    const depth = Math.floor(position + REACH)
                    setTrace((current) => (current.depth === depth ? current : { mode: "travelling", depth }))
                },
                finish
            )
        },
        [stop]
    )

    // Play once, the first time the diagram is on screen after hydration.
    useEffect(() => {
        const stage = stageRef.current
        if (!stage) return

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return
                observer.disconnect()
                if (!hasPlayedRef.current) play()
            },
            { threshold: 0.5 }
        )
        observer.observe(stage)

        return () => {
            observer.disconnect()
            stop()
        }
    }, [play, stop])

    const switchSystem = (id: string) => {
        stop()
        hasPlayedRef.current = true
        setTrace(IDLE)
        setAnnouncement("")
        setSelected(0)
        setSystemId(id)
    }

    const sendRequest = () => {
        const [first, , , last] = system.nodes
        setAnnouncement(`Request sent from ${first.title} to ${last.title}.`)
        play(() => setAnnouncement(`Response returned to ${first.title}.`))
    }

    return (
        <section aria-labelledby="request-trace-heading" className="min-w-0">
            <h2 id="request-trace-heading" className="sr-only">
                Request path through a system I built
            </h2>

            <fieldset>
                <legend className="text-sm text-muted-foreground">Follow a request through</legend>
                <div className="flex gap-5 border-b border-border sm:gap-7">
                    {TRACE_SYSTEMS.map(({ id, name }) => (
                        <label key={id} className="cursor-pointer">
                            <input
                                type="radio"
                                name="trace-system"
                                value={id}
                                checked={id === systemId}
                                onChange={() => switchSystem(id)}
                                className="peer sr-only"
                            />
                            <span className="relative flex h-11 items-center rounded-sm text-sm font-medium text-muted-foreground after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-primary after:opacity-0 hover:text-foreground active:text-foreground/70 peer-checked:text-foreground peer-checked:after:opacity-100 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring">
                                {name}
                            </span>
                        </label>
                    ))}
                </div>
            </fieldset>

            <div ref={stageRef} className="relative mt-5 flex flex-col gap-4 lg:mt-7 lg:block">
                <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    onClick={sendRequest}
                    className="w-full gap-2.5 px-4 sm:w-auto sm:self-start lg:absolute lg:right-0 lg:top-1.5 lg:z-10"
                >
                    <span aria-hidden className="h-2 w-2 rounded-full bg-primary" />
                    Send request
                </Button>

                <div className="relative">
                    <ol className="flex flex-col gap-5 lg:gap-9">
                        {system.nodes.map((node, index) => (
                            <li
                                key={index}
                                style={{ "--depth": index } as CSSProperties}
                                className="lg:ml-[calc(var(--depth)*4rem)] lg:w-[calc(100%-12rem)]"
                            >
                                <button
                                    type="button"
                                    aria-describedby={`trace-node-${index}`}
                                    onPointerEnter={() => setSelected(index)}
                                    onFocus={() => setSelected(index)}
                                    onClick={() => setSelected(index)}
                                    className={cn(
                                        "relative flex h-14 w-full items-center rounded-md border pl-11 pr-4 text-left font-medium active:border-foreground",
                                        selected === index ? "border-input bg-muted" : "border-border bg-card"
                                    )}
                                >
                                    <span
                                        aria-hidden
                                        className={cn(
                                            "absolute -inset-px rounded-md border border-primary bg-primary/10 transition-opacity duration-200",
                                            nodeGlow(trace, index)
                                        )}
                                    />
                                    <span className="relative">{node.title}</span>
                                </button>
                                <span id={`trace-node-${index}`} hidden>
                                    {node.description}
                                </span>
                            </li>
                        ))}
                    </ol>
                    <Rail trace={trace} layout={VERTICAL} className="lg:hidden" />
                    <Rail trace={trace} layout={STEPPED} className="hidden lg:block" />
                </div>
            </div>

            {/* Sighted visitors read the selected description here; screen readers get it from the node itself. */}
            <div aria-hidden className="mt-5 min-h-20 sm:min-h-14 lg:mt-7">
                <p className="font-medium">{system.nodes[selected].title}</p>
                <p className="text-muted-foreground">{system.nodes[selected].description}</p>
            </div>

            <p className="mt-3 min-h-12 sm:min-h-6">
                <Link
                    href={system.caseStudy}
                    className="inline-flex items-center underline decoration-input underline-offset-4 transition-colors hover:decoration-primary active:text-foreground/70 pointer-coarse:min-h-11"
                >
                    Read the {system.name} case study
                </Link>
            </p>

            <p role="status" className="sr-only">
                {announcement}
            </p>
        </section>
    )
}

function nodeGlow({ mode, depth }: Trace, index: number) {
    if (index > depth) return "opacity-0"
    return mode === "static" || index === depth ? "opacity-100" : "opacity-50"
}

/*
 * The rail joins the dots of all four nodes with a single SVG path, so one number (--progress, 0 to 1)
 * places the pulse. Its geometry mirrors the node sizes above: 56 px rows, a dot 24 px from the left edge,
 * and either a 20 px gap (vertical) or a 36 px gap with a 64 px step to the right (stepped).
 */
type RailLayout = { width: number; height: number; path: string; dots: { x: number; y: number }[] }

const ROW = 56
const DOT_X = 24
const VERTICAL = buildRail({ gap: 20, step: 0 })
const STEPPED = buildRail({ gap: 36, step: 64 })

function buildRail({ gap, step }: { gap: number; step: number }): RailLayout {
    const dots = [0, 1, 2, 3].map((i) => ({ x: DOT_X + i * step, y: ROW / 2 + i * (ROW + gap) }))
    const radius = step ? 10 : 0
    const path = dots
        .map(({ x, y }, i) => {
            if (i === 0) return `M${x} ${y}`
            if (!step) return `V${y}`
            const previousX = dots[i - 1].x
            return `V${y - radius}Q${previousX} ${y} ${previousX + radius} ${y}H${x}`
        })
        .join("")
    return { width: DOT_X * 2 + LAST * step, height: ROW * 4 + gap * 3, path, dots }
}

function Rail({ trace, layout, className }: { trace: Trace; layout: RailLayout; className?: string }) {
    const { width, height, path, dots } = layout
    const active = trace.mode !== "idle"

    return (
        <svg
            aria-hidden
            viewBox={`0 0 ${width} ${height}`}
            // Sized in rem like the nodes, so the two stay aligned when the visitor changes the base font size.
            style={{ width: `${width / 16}rem`, height: `${height / 16}rem` }}
            className={cn("pointer-events-none absolute left-0 top-0", className)}
            fill="none"
        >
            <path d={path} className="stroke-input" strokeWidth={1.5} />
            {/* Open connection: follows the request down and retracts with the response. */}
            <path
                d={path}
                pathLength={1}
                strokeWidth={1.5}
                className={cn("stroke-primary", active ? "opacity-100" : "opacity-0")}
                style={{ strokeDasharray: "calc(var(--progress, 0) * 1px) 2px" }}
            />
            {dots.map(({ x, y }, index) => (
                <g key={index}>
                    <circle cx={x} cy={y} r={4.5} strokeWidth={1.5} className="fill-card stroke-input" />
                    <circle
                        cx={x}
                        cy={y}
                        r={5.25}
                        className={cn(
                            "fill-primary transition-opacity duration-200",
                            index <= trace.depth ? "opacity-100" : "opacity-0"
                        )}
                    />
                </g>
            ))}
            {/* The travelling request. */}
            <path
                d={path}
                pathLength={1}
                strokeWidth={5}
                strokeLinecap="round"
                className={cn("stroke-primary", trace.mode === "travelling" ? "opacity-100" : "opacity-0")}
                style={{ strokeDasharray: "0.04px 2px", strokeDashoffset: "calc(0.02px - var(--progress, 0) * 1px)" }}
            />
        </svg>
    )
}

// Where the pulse is, in node units, after the given time: wait at a stop, then ease to the next one.
function positionAt(ms: number) {
    const leg = Math.min(Math.floor(ms / LEG_MS), STOPS.length - 2)
    const t = Math.min(Math.max((ms - leg * LEG_MS - STOP_MS) / HOP_MS, 0), 1)
    const eased = t * t * (3 - 2 * t)
    return STOPS[leg] + (STOPS[leg + 1] - STOPS[leg]) * eased
}
