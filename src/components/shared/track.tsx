import { cn } from "@/lib/utils"

export type TrackItem = {
    // Short code in front of the text.
    code?: string
    text: string
    // Fills the dot, for the point everything before leads to.
    marked?: boolean
}

// Steps joined by a line, one under the other. With `inline` they form one row on wide screens.
export function Track({ items, inline = false, className }: { items: TrackItem[]; inline?: boolean; className?: string }) {
    return (
        <ol className={cn(inline && "xl:grid xl:grid-flow-col xl:auto-cols-fr", className)}>
            {items.map(({ code, text, marked }) => (
                <TrackStep key={text} marked={marked} inline={inline} className="pb-3.5 last:pb-0">
                    <span className="flex items-baseline">
                        {code && <span className="w-11 shrink-0 font-mono text-sm text-muted-foreground">{code}</span>}
                        <span className={cn("text-pretty", marked && "font-medium")}>{text}</span>
                    </span>
                </TrackStep>
            ))}
        </ol>
    )
}

type TrackStepProps = { marked?: boolean; inline?: boolean; className?: string; children: React.ReactNode }

// One list item with its dot, and the line to the next item.
export function TrackStep({ marked = false, inline = false, className, children }: TrackStepProps) {
    return (
        <li className={cn("group/step relative pl-7", inline && "xl:pb-0 xl:pl-0 xl:pr-6 xl:pt-6", className)}>
            <span
                aria-hidden
                className={cn(
                    "absolute left-1 top-3 h-full w-0.5 bg-input group-last/step:hidden",
                    inline && "xl:left-0 xl:top-1 xl:h-0.5 xl:w-full"
                )}
            />
            <span
                aria-hidden
                className={cn(
                    "absolute left-0 top-[0.4375rem] h-2.5 w-2.5 rounded-full border-[1.5px]",
                    marked ? "border-primary bg-primary" : "border-input bg-background",
                    inline && "xl:top-0"
                )}
            />
            {children}
        </li>
    )
}
