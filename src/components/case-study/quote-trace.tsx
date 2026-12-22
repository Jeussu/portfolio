"use client"

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react"

import { Button } from "@/components/ui/button"
import { LEG_MS, positionAt } from "@/lib/pace"
import { tween } from "@/lib/tween"
import { cn } from "@/lib/utils"

export type TraceStep = {
    title: string
    text: string
    // The way to the next step is not part of the request itself; it happens later, in the background.
    thenLater?: boolean
}

/*
 * The steps of one request. Their texts are always there; only the marker on the line moves. The texts differ in height,
 * so the line consists of one part per step and CSS places everything from --progress (0 to 1).
 * --at is the distance to a step in steps: negative before the request reaches it, 0 at the step, 1 at the next one.
 */
export function QuoteTrace({ steps }: { steps: TraceStep[] }) {
    const stageRef = useRef<HTMLOListElement>(null)
    const stopRef = useRef<(() => void) | null>(null)
    const [status, setStatus] = useState("")
    const last = steps.length - 1

    const play = useCallback(
        (onDone?: () => void) => {
            const stage = stageRef.current
            if (!stage) return

            const duration = last * LEG_MS
            const stops = Array.from({ length: last + 1 }, (_, index) => index)
            stopRef.current?.()
            stopRef.current = tween(
                duration,
                (progress) => stage.style.setProperty("--progress", String(positionAt(progress * duration, stops) / last)),
                onDone
            )
        },
        [last]
    )

    // Plays once, the first time the steps are on screen. With reduced motion, or without JavaScript, the path stays lit.
    useEffect(() => {
        const stage = stageRef.current
        if (!stage || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

        stage.style.setProperty("--progress", "0")
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return
                observer.disconnect()
                play()
            },
            { rootMargin: "0px 0px -30%" }
        )
        observer.observe(stage)

        return () => {
            observer.disconnect()
            stopRef.current?.()
        }
    }, [play])

    const replay = () => {
        setStatus("")
        play(() => setStatus("The request has passed all steps."))
    }

    return (
        <div className="mt-6 max-w-[52rem]">
            <ol ref={stageRef} style={{ "--progress": 1 } as CSSProperties} className="flex flex-col gap-5">
                {steps.map(({ title, text, thenLater }, index) => (
                    <li
                        key={title}
                        style={{ "--at": `calc(var(--progress) * ${last} - ${index})` } as CSSProperties}
                        className="relative grid gap-x-6 gap-y-2 md:grid-cols-[21rem_minmax(0,1fr)] md:items-center"
                    >
                        <div className="relative flex min-h-14 items-center rounded-md border border-border bg-card py-2 pl-11 pr-4 font-medium">
                            <span
                                aria-hidden
                                style={{ opacity: "calc(1 - max(var(--at), -4 * var(--at)))" }}
                                className="absolute -inset-px rounded-md border border-primary bg-primary/10"
                            />
                            <span className="relative text-pretty">{title}</span>
                        </div>
                        <p className="pl-11 text-pretty text-muted-foreground md:pl-0">{text}</p>

                        {index < last && (
                            <span aria-hidden className="absolute left-6 top-7 z-10 h-[calc(100%+1.25rem)]">
                                <span
                                    className={cn(
                                        "absolute inset-y-0 -left-px w-0.5",
                                        thenLater &&
                                            "[mask-image:repeating-linear-gradient(to_bottom,#000_0_0.3rem,transparent_0.3rem_0.6rem)]"
                                    )}
                                >
                                    <span className="absolute inset-0 bg-input" />
                                    <span
                                        style={{ transform: "scaleY(clamp(0, var(--at), 1))" }}
                                        className="absolute inset-0 origin-top bg-primary"
                                    />
                                </span>
                                <span
                                    style={{
                                        top: "calc(clamp(0, var(--at), 1) * 100%)",
                                        opacity: "calc(var(--at) * (1 - var(--at)) * 1000)",
                                    }}
                                    className="absolute -left-1 -mt-1 h-2 w-2 rounded-full bg-primary"
                                />
                            </span>
                        )}
                        <span aria-hidden className="absolute left-6 top-7 z-20">
                            <span className="absolute -left-[5px] -top-[5px] h-2.5 w-2.5 rounded-full border-[1.5px] border-input bg-card" />
                            <span
                                style={{ opacity: "calc((var(--at) + 0.12) * 1000)" }}
                                className="absolute -left-[5px] -top-[5px] h-2.5 w-2.5 rounded-full bg-primary"
                            />
                        </span>
                    </li>
                ))}
            </ol>

            {/* With reduced motion, or without JavaScript, there is nothing to replay. */}
            <Button
                type="button"
                variant="outline"
                onClick={replay}
                className="mt-6 gap-2.5 motion-reduce:hidden noscript:hidden"
            >
                <span aria-hidden className="h-2 w-2 rounded-full bg-primary" />
                Follow the request again
            </Button>
            <p role="status" className="sr-only">
                {status}
            </p>
        </div>
    )
}
