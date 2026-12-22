import Link from "next/link"

import { CountUp } from "@/components/home/count-up"
import { METRICS } from "@/lib/data"

export function ImpactMetrics() {
    return (
        <section aria-labelledby="metrics-heading" className="border-y border-border">
            <h2 id="metrics-heading" className="sr-only">
                Results from production work
            </h2>
            {/* The 1px gaps over the border colour draw the hairlines at every column count. */}
            <ul className="container mx-auto grid gap-px bg-border md:grid-cols-2 xl:grid-cols-4">
                {METRICS.map((metric) => (
                    <li key={metric.label} className="bg-background">
                        <Link
                            href={metric.href}
                            className="group block h-full px-4 py-8 transition-colors hover:bg-muted active:bg-muted/60"
                        >
                            <p className="font-mono text-4xl font-medium tabular-nums tracking-tight">
                                <CountUp value={metric.value} />
                            </p>
                            <p className="mt-3 font-medium underline decoration-input underline-offset-4 transition-colors group-hover:decoration-primary">
                                {metric.label}
                            </p>
                            <p className="mt-1.5 text-muted-foreground">{metric.description}</p>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    )
}
