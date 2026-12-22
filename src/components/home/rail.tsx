import { cn } from "@/lib/utils"

/*
 * The rail joins the dots of a column of nodes with a single SVG path, so one number (--progress, 0 to 1, set on any
 * ancestor) places the request. Its geometry mirrors the nodes: 56 px rows and a dot 24 px from the left edge.
 */
export type RailLayout = { width: number; height: number; path: string; dots: { x: number; y: number }[] }

const ROW = 56
const DOT_X = 24

// `gap` is the space between rows and `step` how far each row moves to the right, both in px.
export function buildRail({ rows, gap, step = 0 }: { rows: number; gap: number; step?: number }): RailLayout {
    const dots = Array.from({ length: rows }, (_, i) => ({ x: DOT_X + i * step, y: ROW / 2 + i * (ROW + gap) }))
    const radius = step ? 10 : 0
    const path = dots
        .map(({ x, y }, i) => {
            if (i === 0) return `M${x} ${y}`
            if (!step) return `V${y}`
            const previousX = dots[i - 1].x
            return `V${y - radius}Q${previousX} ${y} ${previousX + radius} ${y}H${x}`
        })
        .join("")
    return { width: DOT_X * 2 + (rows - 1) * step, height: ROW * rows + gap * (rows - 1), path, dots }
}

export function Rail({
    layout,
    depth,
    pulse = false,
    className,
}: {
    layout: RailLayout
    // Deepest lit dot, or -1 when nothing is lit.
    depth: number
    // Shows the travelling request; movePulse() places it.
    pulse?: boolean
    className?: string
}) {
    const { width, height, path, dots } = layout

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
                className={cn("stroke-primary", depth < 0 && "opacity-0")}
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
                            "fill-primary transition-opacity duration-200 motion-reduce:transition-none",
                            index <= depth ? "opacity-100" : "opacity-0"
                        )}
                    />
                </g>
            ))}
            <circle data-pulse r={4} className={cn("fill-primary", !pulse && "opacity-0")} />
        </svg>
    )
}

// The amber frame around a lit node. Nodes above the deepest one stay half lit: they wait for its response.
export function NodeGlow({ index, depth, all = false }: { index: number; depth: number; all?: boolean }) {
    return (
        <span
            aria-hidden
            className={cn(
                "absolute -inset-px rounded-md border border-primary bg-primary/10 transition-opacity duration-200 motion-reduce:transition-none",
                index > depth ? "opacity-0" : all || index === depth ? "opacity-100" : "opacity-50"
            )}
        />
    )
}

// Puts the request at `progress` (0 to 1) along every visible rail inside `stage`.
export function movePulse(stage: HTMLElement, progress: number) {
    stage.style.setProperty("--progress", String(progress))
    for (const svg of stage.querySelectorAll("svg")) {
        const path = svg.querySelector("path")
        // A path that is not rendered has no measurable length in every browser.
        if (!path || svg.getClientRects().length === 0) continue
        const { x, y } = path.getPointAtLength(progress * path.getTotalLength())
        svg.querySelector("[data-pulse]")?.setAttribute("transform", `translate(${x} ${y})`)
    }
}
