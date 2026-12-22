import { TextLink } from "@/components/ui/text-link"
import { cn } from "@/lib/utils"

type LinkRowProps = {
    links: { label: string; href: string }[]
    // What the links belong to, for screen readers, on pages that repeat the same links for several things.
    about?: string
    className?: string
}

export function LinkRow({ links, about, className }: LinkRowProps) {
    return (
        <div className={cn("flex flex-wrap items-center gap-x-6 gap-y-2", className)}>
            {links.map(({ label, href }) => (
                <TextLink key={href} href={href}>
                    {label}
                    {about && <span className="sr-only"> of {about}</span>}
                </TextLink>
            ))}
        </div>
    )
}
