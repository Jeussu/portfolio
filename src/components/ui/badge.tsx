import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: "default" | "secondary" | "outline"
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
    return (
        <div
            className={cn(
                "inline-flex items-center rounded-sm border px-2 py-0.5 text-xs font-medium",
                {
                    "border-transparent bg-primary text-primary-foreground": variant === "default",
                    "border-transparent bg-secondary text-secondary-foreground": variant === "secondary",
                    "border-border text-foreground": variant === "outline",
                },
                className
            )}
            {...props}
        />
    )
}
