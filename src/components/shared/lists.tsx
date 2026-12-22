import { cn } from "@/lib/utils"

// Short facts, each under its label. One column unless the class names say otherwise.
export function Facts({ facts, className }: { facts: { label: string; value: React.ReactNode }[]; className?: string }) {
    return (
        <dl className={cn("grid content-start gap-x-10", className)}>
            {facts.map(({ label, value }) => (
                <div key={label} className="border-t border-border py-4">
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd className="mt-1 text-pretty">{value}</dd>
                </div>
            ))}
        </dl>
    )
}

// A term and its description side by side, separated by hairlines.
export function Rows({ rows, className }: { rows: { term: string; text: React.ReactNode }[]; className?: string }) {
    return (
        <dl className={cn("mt-6 max-w-[52rem] border-b border-border", className)}>
            {rows.map(({ term, text }) => (
                <div
                    key={term}
                    className="grid gap-x-8 gap-y-1 border-t border-border py-4 sm:grid-cols-[13rem_minmax(0,1fr)]"
                >
                    <dt className="font-medium">{term}</dt>
                    <dd className="text-pretty text-muted-foreground">{text}</dd>
                </div>
            ))}
        </dl>
    )
}

export function PlainList({ items }: { items: string[] }) {
    return (
        <ul className="mt-4 max-w-[42rem] border-b border-border">
            {items.map((item) => (
                <li key={item} className="border-t border-border py-3 text-pretty">
                    {item}
                </li>
            ))}
        </ul>
    )
}

type ComparisonProps = {
    columns: [string, string]
    rows: { title?: string; cells: [string, string] }[]
}

// Two texts per row next to each other. Wide screens name the columns once; narrow ones name every text.
export function Comparison({ columns, rows }: ComparisonProps) {
    const hasTitles = rows.some(({ title }) => title)
    const grid = hasTitles
        ? "gap-x-10 gap-y-3 md:grid-cols-2 xl:grid-cols-[14rem_minmax(0,1fr)_minmax(0,1fr)]"
        : "gap-x-10 gap-y-3 md:grid-cols-2"

    return (
        <div className="mt-6">
            <div aria-hidden className={`hidden pb-2 text-sm text-muted-foreground ${hasTitles ? "xl:grid" : "md:grid"} ${grid}`}>
                {hasTitles && <span />}
                {columns.map((column) => (
                    <span key={column}>{column}</span>
                ))}
            </div>
            <ul className="border-b border-border">
                {rows.map(({ title, cells }) => (
                    <li key={cells[0]} className={`grid border-t border-border py-5 ${grid}`}>
                        {title && <h3 className="text-pretty font-medium md:col-span-2 xl:col-span-1">{title}</h3>}
                        {cells.map((cell, index) => (
                            <div key={columns[index]}>
                                <p className={`text-sm text-muted-foreground ${hasTitles ? "xl:sr-only" : "md:sr-only"}`}>
                                    {columns[index]}
                                </p>
                                <p className="text-pretty">{cell}</p>
                            </div>
                        ))}
                    </li>
                ))}
            </ul>
        </div>
    )
}

// Figures in one strip, in the style of the results on the home page.
export function StatStrip({ stats, className }: { stats: { value: string; label: string; text: string }[]; className: string }) {
    return (
        <ul className={`mt-6 grid gap-x-8 border-b border-border ${className}`}>
            {stats.map(({ value, label, text }) => (
                <li key={label} className="border-t border-border py-6">
                    <p className="font-medium">
                        <span className="block font-mono text-3xl tabular-nums tracking-tight">{value} </span>
                        <span className="mt-2 block">{label}</span>
                    </p>
                    <p className="mt-1.5 text-pretty text-sm text-muted-foreground">{text}</p>
                </li>
            ))}
        </ul>
    )
}
