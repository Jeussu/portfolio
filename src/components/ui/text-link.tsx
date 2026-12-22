import Link from "next/link"

import { cn } from "@/lib/utils"

// An underlined link for running text and link rows. External addresses open in a new tab and say so.
export function TextLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
    const classes = cn(
        "inline-flex items-center underline decoration-input underline-offset-4 transition-colors hover:decoration-primary active:text-foreground/70 pointer-coarse:min-h-11",
        className
    )

    if (!href.startsWith("http")) {
        return (
            <Link href={href} className={classes}>
                {children}
            </Link>
        )
    }

    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
            {children}
            <span className="sr-only"> (opens in a new tab)</span>
        </a>
    )
}
