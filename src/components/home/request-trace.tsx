"use client"

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react"

import { buildRail, movePulse, NodeGlow, Rail } from "@/components/home/rail"
import { ViewSwitch } from "@/components/home/view-switch"
import { Button } from "@/components/ui/button"
import { TextLink } from "@/components/ui/text-link"
import { TRACE_SYSTEMS } from "@/lib/data"
import { tween } from "@/lib/tween"
import { cn } from "@/lib/utils"

const LAST = 3
const VERTICAL = buildRail({ rows: 4, gap: 20 })
const STEPPED = buildRail({ rows: 4, gap: 36, step: 64 })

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
    // The node the visitor pointed at. Until there is one, the description follows the request.
    const [chosen, setChosen] = useState<number | null>(null)
    const [trace, setTrace] = useState(IDLE)
    const [announcement, setAnnouncement] = useState("")

    const stageRef = useRef<HTMLDivElement>(null)
    const stopRef = useRef<(() => void) | null>(null)
    const hasPlayedRef = useRef(false)

    const system = TRACE_SYSTEMS.find(({ id }) => id === systemId) ?? TRACE_SYSTEMS[0]
    const selected = chosen ?? (trace.mode === "travelling" ? trace.depth : 0)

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
            setChosen(null)

            const finish = () => {
                stopRef.current = null
                setTrace(IDLE)
                setChosen(null)
                onDone?.()
            }

            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                movePulse(stage, 1)
                setTrace({ mode: "static", depth: LAST })
                const timer = setTimeout(finish, REDUCED_MOTION_HOLD_MS)
                stopRef.current = () => clearTimeout(timer)
                return
            }

            movePulse(stage, 0)
            setTrace({ mode: "travelling", depth: 0 })
            stopRef.current = tween(
                ROUND_TRIP_MS,
                (progress) => {
                    const position = positionAt(progress * ROUND_TRIP_MS)
                    movePulse(stage, position / LAST)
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
        setChosen(null)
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

            <ViewSwitch
                legend="Follow a request through"
                name="trace-system"
                options={TRACE_SYSTEMS}
                value={systemId}
                onChange={switchSystem}
                className="gap-5 sm:gap-7"
            />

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
                                    onPointerEnter={() => setChosen(index)}
                                    onFocus={() => setChosen(index)}
                                    onClick={() => setChosen(index)}
                                    className={cn(
                                        "relative flex h-14 w-full items-center rounded-md border pl-11 pr-4 text-left font-medium active:border-foreground",
                                        selected === index ? "border-input bg-muted" : "border-border bg-card"
                                    )}
                                >
                                    <NodeGlow index={index} depth={trace.depth} all={trace.mode === "static"} />
                                    <span className="relative">{node.title}</span>
                                </button>
                                <span id={`trace-node-${index}`} hidden>
                                    {node.description}
                                </span>
                            </li>
                        ))}
                    </ol>
                    <Rail layout={VERTICAL} depth={trace.depth} pulse={trace.mode === "travelling"} className="lg:hidden" />
                    <Rail layout={STEPPED} depth={trace.depth} pulse={trace.mode === "travelling"} className="hidden lg:block" />
                </div>
            </div>

            {/* Sighted visitors read the selected description here; screen readers get it from the node itself. */}
            <div aria-hidden className="mt-5 min-h-20 sm:min-h-14 lg:mt-7">
                <p className="font-medium">{system.nodes[selected].title}</p>
                <p className="text-muted-foreground">{system.nodes[selected].description}</p>
            </div>

            <p className="mt-3 min-h-12 sm:min-h-6">
                <TextLink href={system.caseStudy}>Read the {system.name} case study</TextLink>
            </p>

            <p role="status" className="sr-only">
                {announcement}
            </p>
        </section>
    )
}

// Where the pulse is, in node units, after the given time: wait at a stop, then ease to the next one.
function positionAt(ms: number) {
    const leg = Math.min(Math.floor(ms / LEG_MS), STOPS.length - 2)
    const t = Math.min(Math.max((ms - leg * LEG_MS - STOP_MS) / HOP_MS, 0), 1)
    const eased = t * t * (3 - 2 * t)
    return STOPS[leg] + (STOPS[leg + 1] - STOPS[leg]) * eased
}
