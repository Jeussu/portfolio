import { cn } from "@/lib/utils"

// The width and the outer spacing of every page below the home page.
export function PageBody({ className, children }: { className?: string; children: React.ReactNode }) {
    return <div className={cn("container mx-auto px-4 pb-20 pt-10 lg:pb-28 lg:pt-16", className)}>{children}</div>
}

export function PageHeader({ title, intro, children }: { title: string; intro: string; children?: React.ReactNode }) {
    return (
        <header>
            <h1 className="text-balance text-display">{title}</h1>
            <p className="mt-4 max-w-[46rem] text-pretty text-lead text-muted-foreground">{intro}</p>
            {children}
        </header>
    )
}
