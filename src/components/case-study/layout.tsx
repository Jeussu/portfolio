import { Contents, type ContentsEntry } from "@/components/case-study/contents"
import { Button } from "@/components/ui/button"
import { TextLink } from "@/components/ui/text-link"
import { PROFILE } from "@/lib/data"
import { cn } from "@/lib/utils"

type CaseStudyLayoutProps = {
    title: string
    summary: string
    facts: { label: string; value: React.ReactNode }[]
    // Shown at full page width under the facts.
    image?: React.ReactNode
    // The entries of the contents list, in page order.
    sections: ContentsEntry[]
    note: { id: string; title: string; text: string }
    next: { href: string; title: string; text: string }
    children: React.ReactNode
}

export function CaseStudyLayout({ title, summary, facts, image, sections, note, next, children }: CaseStudyLayoutProps) {
    return (
        <>
            <div className="container mx-auto px-4 pb-20 pt-10 lg:pb-28 lg:pt-16">
                <header>
                    <h1 className="text-balance text-display">{title}</h1>
                    <p className="mt-4 max-w-[46rem] text-pretty text-lead text-muted-foreground">{summary}</p>
                    <dl className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
                        {facts.map(({ label, value }) => (
                            <div key={label} className="border-t border-border py-4">
                                <dt className="text-sm text-muted-foreground">{label}</dt>
                                <dd className="mt-1 text-pretty">{value}</dd>
                            </div>
                        ))}
                    </dl>
                    {image && <div className="mt-4">{image}</div>}
                </header>

                <div className="mt-8 lg:mt-14 lg:grid lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-12 xl:gap-16">
                    <ContentsDisclosure sections={sections} />
                    <Contents sections={sections} />
                    <article className="mt-12 space-y-20 lg:mt-6 lg:space-y-28">
                        {children}
                        <aside
                            id={note.id}
                            aria-label={note.title}
                            className="max-w-[42rem] scroll-mt-20 rounded-lg border border-border p-5 text-sm sm:p-6"
                        >
                            <p className="font-medium">{note.title}</p>
                            <p className="mt-1.5 text-pretty text-muted-foreground">{note.text}</p>
                        </aside>
                    </article>
                </div>
            </div>

            <section aria-labelledby="next-heading" className="border-t border-border">
                <div className="container mx-auto flex flex-col items-start gap-8 px-4 py-14 lg:flex-row lg:items-center lg:justify-between lg:py-16">
                    <div>
                        <h2 id="next-heading" className="text-title">
                            {next.title}
                        </h2>
                        <p className="mt-2 max-w-[40rem] text-pretty text-muted-foreground">{next.text}</p>
                        <p className="mt-3">
                            <TextLink href={next.href}>Read the case study</TextLink>
                        </p>
                    </div>
                    <Button asChild size="lg">
                        <a href={`mailto:${PROFILE.email}`}>Email {PROFILE.email}</a>
                    </Button>
                </div>
            </section>
        </>
    )
}

type SectionProps = { id: string; title: string; children: React.ReactNode }

// The id is the address of the section in shared links. The scroll margin keeps the heading below the sticky header.
export function Section({ id, title, children }: SectionProps) {
    return (
        <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-20">
            <h2 id={`${id}-heading`} className="max-w-[42rem] text-balance text-title">
                {title}
            </h2>
            {children}
        </section>
    )
}

export function SubSection({ id, title, children }: SectionProps) {
    return (
        <section id={id} aria-labelledby={`${id}-heading`} className="mt-12 scroll-mt-20">
            <h3 id={`${id}-heading`} className="max-w-[42rem] text-balance text-heading">
                {title}
            </h3>
            {children}
        </section>
    )
}

// Running text in a comfortable width. Diagrams, images and tables use the whole column.
export function Prose({ className, children }: { className?: string; children: React.ReactNode }) {
    return <div className={cn("mt-4 max-w-[42rem] space-y-4 text-pretty", className)}>{children}</div>
}

// The links of the contents list, for screens that have no room for the list next to the text.
function ContentsDisclosure({ sections }: { sections: ContentsEntry[] }) {
    return (
        <details className="group border-y border-border lg:hidden">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between font-medium active:text-foreground/70 [&::-webkit-details-marker]:hidden">
                On this page
                <svg
                    aria-hidden
                    viewBox="0 0 12 8"
                    className="h-2 w-3 fill-none stroke-muted-foreground stroke-[1.5] group-open:rotate-180"
                >
                    <path d="m1 1.5 5 5 5-5" />
                </svg>
            </summary>
            <nav aria-label="On this page" className="pb-3">
                <ul className="gap-x-8 sm:columns-2">
                    {sections.map(({ id, label }) => (
                        <li key={id} className="break-inside-avoid">
                            <a
                                href={`#${id}`}
                                className="flex min-h-11 items-center text-muted-foreground transition-colors hover:text-foreground active:text-foreground/70"
                            >
                                {label}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </details>
    )
}
