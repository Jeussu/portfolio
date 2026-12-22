import { ImageResponse } from "next/og"

import { PROFILE } from "@/lib/data"

export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

// The dark theme's colors. The image renderer does not know the variables from globals.css.
const colors = { background: "#0c0d0e", foreground: "#ecedef", muted: "#9ea3a9", line: "#60666c", primary: "#f2b440" }

type SocialImageProps = {
    title: string
    text: string
    // Fills the lower half of the image.
    children: React.ReactNode
}

// An image for link previews. It has to work at a third of its size, so it holds two lines of large text and no more.
// The font is Geist, which next/og brings along in one weight.
export function socialImage({ title, text, children }: SocialImageProps) {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: "76px 72px 0",
                    background: colors.background,
                    color: colors.foreground,
                }}
            >
                <div style={{ display: "flex", flexDirection: "column" }}>
                    <div style={{ display: "flex", fontSize: 88, lineHeight: 1.1, letterSpacing: "-0.04em" }}>{title}</div>
                    <div style={{ display: "flex", marginTop: 16, fontSize: 42, color: colors.muted }}>{text}</div>
                </div>
                {children}
            </div>
        ),
        size
    )
}

export const caseStudyBy = `Case study by ${PROFILE.name}`

const NODES = [0, 1, 2, 3].map((index) => ({ x: 24 + index * 320, y: 24 + index * 76 }))
const PATH = NODES.map(({ x, y }, index) =>
    index === 0 ? `M${x} ${y}` : `V${y - 28}Q${NODES[index - 1].x} ${y} ${NODES[index - 1].x + 28} ${y}H${x}`
).join("")

// The site's rail with its four nodes: the request has arrived at the last one, or lights the whole way.
export function SocialRail({ whole = false }: { whole?: boolean }) {
    return (
        <svg width="1056" height="330" viewBox="0 0 1056 330" fill="none">
            <path d={PATH} stroke={whole ? colors.primary : colors.line} strokeWidth="5" />
            {NODES.map(({ x, y }, index) =>
                whole || index === NODES.length - 1 ? (
                    <circle key={x} cx={x} cy={y} r="20" fill={colors.primary} />
                ) : (
                    <circle key={x} cx={x} cy={y} r="16" fill={colors.background} stroke={colors.line} strokeWidth="5" />
                )
            )}
        </svg>
    )
}
