import { PROFILE } from "@/lib/data"

const linkClassName =
    "inline-flex items-center text-foreground underline decoration-input underline-offset-4 transition-colors hover:decoration-primary active:text-foreground/70 pointer-coarse:min-h-11"

export function Footer() {
    return (
        <footer className="border-t border-border">
            <div className="container mx-auto flex flex-col gap-4 px-4 py-8 md:flex-row md:items-center md:justify-between">
                <div>
                    <p className="font-semibold tracking-tight">{PROFILE.name}</p>
                    <p className="text-muted-foreground">Based in {PROFILE.location}.</p>
                </div>

                <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
                    <li>
                        <a href={`mailto:${PROFILE.email}`} className={linkClassName}>
                            {PROFILE.email}
                        </a>
                    </li>
                    <li>
                        <ExternalLink href={PROFILE.github}>GitHub</ExternalLink>
                    </li>
                    <li>
                        <ExternalLink href={PROFILE.linkedin}>LinkedIn</ExternalLink>
                    </li>
                </ul>
            </div>
        </footer>
    )
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={linkClassName}>
            {children}
            <span className="sr-only"> (opens in a new tab)</span>
        </a>
    )
}
