"use client"

import { useEffect, useState } from "react"

import { observeReached } from "@/lib/reached"
import { cn } from "@/lib/utils"

export type ContentsEntry = { id: string; label: string }

// Plain anchor links, so they work without JavaScript. The browser scrolls smoothly unless reduced motion is preferred.
export function Contents({ sections }: { sections: ContentsEntry[] }) {
    const [current, setCurrent] = useState(0)

    useEffect(() => {
        const elements = sections.map(({ id }) => document.getElementById(id)).filter((element) => element !== null)
        // The line is high up on the screen, where a section lands when its link is followed.
        return observeReached(elements, "70%", (count) => setCurrent(Math.max(count - 1, 0)))
    }, [sections])

    return (
        <nav
            aria-label="On this page"
            className="sticky top-14 hidden max-h-[calc(100vh-3.5rem)] self-start overflow-y-auto py-6 lg:block"
        >
            <p className="text-sm font-medium">On this page</p>
            <ul className="mt-3 border-l border-border text-sm">
                {sections.map(({ id, label }, index) => (
                    <li key={id}>
                        <a
                            href={`#${id}`}
                            aria-current={index === current ? "true" : undefined}
                            className={cn(
                                "-ml-px block border-l-2 py-1.5 pl-4 -outline-offset-2 transition-colors hover:text-foreground active:text-foreground/70",
                                index === current ? "border-primary text-foreground" : "border-transparent text-muted-foreground"
                            )}
                        >
                            {label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    )
}
