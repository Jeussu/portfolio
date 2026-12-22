"use client"

import { useEffect, useRef, useState } from "react"

import { tween } from "@/lib/tween"

const COUNT_MS = 1200

/*
 * Counts the number inside a value such as "~40%" up from zero, once, when it scrolls into view.
 * The server HTML holds the final value, and so does the text for screen readers at all times.
 * Values without a number are rendered as they are.
 */
export function CountUp({ value }: { value: string }) {
    const [, prefix, digits, suffix] = /^(\D*)(\d+)(.*)$/.exec(value) ?? []
    if (!digits) return value

    return (
        <>
            <span className="sr-only">{value}</span>
            <span aria-hidden>
                {prefix}
                <Digits digits={digits} />
                {suffix}
            </span>
        </>
    )
}

function Digits({ digits }: { digits: string }) {
    const target = Number(digits)
    const [current, setCurrent] = useState(target)
    const ref = useRef<HTMLSpanElement>(null)

    useEffect(() => {
        const element = ref.current
        if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

        let isFirstReport = true
        let stop: (() => void) | undefined
        const observer = new IntersectionObserver(([entry]) => {
            const wasVisibleOnLoad = isFirstReport && entry.isIntersecting
            isFirstReport = false
            if (!entry.isIntersecting) return

            observer.disconnect()
            // Restarting a number the visitor is already reading would look like a glitch.
            if (wasVisibleOnLoad) return
            stop = tween(COUNT_MS, (progress) => setCurrent(Math.round(target * (1 - (1 - progress) ** 3))))
        })
        observer.observe(element)

        return () => {
            observer.disconnect()
            stop?.()
        }
    }, [target])

    const text = String(current)
    return (
        <span ref={ref}>
            {/* Invisible leading zeros keep the width constant while counting. */}
            <span className="invisible">{"0".repeat(Math.max(0, digits.length - text.length))}</span>
            {text}
        </span>
    )
}
