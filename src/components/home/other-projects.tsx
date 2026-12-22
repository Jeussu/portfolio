import { Button } from "@/components/ui/button"
import { TextLink } from "@/components/ui/text-link"
import { HOME_PROJECTS, PROJECTS } from "@/lib/data"
import { staticImageProps } from "@/lib/image"

export function OtherProjects() {
    return (
        <section aria-labelledby="projects-heading" className="container mx-auto px-4 py-20 lg:py-28">
            <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
                <h2 id="projects-heading" className="text-title">
                    Other projects
                </h2>
                <TextLink href="/projects">View all projects</TextLink>
            </div>

            <ul className="mt-8 border-b border-border">
                {HOME_PROJECTS.map(({ slug, name, summary, image }) => {
                    const project = PROJECTS.find((candidate) => candidate.slug === slug)
                    if (!project) return null
                    const { tags, links, linkNote } = project

                    return (
                        <li
                            key={slug}
                            className="grid gap-x-12 gap-y-5 border-t border-border py-8 md:grid-cols-[minmax(0,1fr)_20rem] lg:grid-cols-[minmax(0,1fr)_24rem]"
                        >
                            <div>
                                <h3 className="text-heading">{name}</h3>
                                <p className="mt-2 max-w-[38rem] text-pretty">{summary}</p>
                                <p className="mt-2 text-sm text-muted-foreground">{tags.join(", ")}</p>
                                {links.github ? (
                                    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                                        <Button asChild variant="outline">
                                            <a href={links.github} target="_blank" rel="noopener noreferrer">
                                                View code
                                                <span className="sr-only"> of {name} (opens in a new tab)</span>
                                            </a>
                                        </Button>
                                        {links.live && (
                                            <TextLink href={links.live} className="text-sm">
                                                Open demo<span className="sr-only"> of {name}</span>
                                            </TextLink>
                                        )}
                                        <p className="basis-full text-sm text-muted-foreground">{linkNote}</p>
                                    </div>
                                ) : (
                                    <p className="mt-5 text-sm text-muted-foreground">
                                        No public repo or demo is shared for this capstone.
                                    </p>
                                )}
                            </div>
                            {image && <Screenshot {...image} />}
                        </li>
                    )
                })}
            </ul>
        </section>
    )
}

function Screenshot({ src, alt }: { src: string; alt: string }) {
    const props = staticImageProps({
        src,
        alt,
        width: 960,
        height: 540,
        sizes: "(min-width: 64rem) 24rem, (min-width: 48rem) 20rem, (min-width: 40rem) 38rem, calc(100vw - 2rem)",
        widths: [384, 640, 828],
    })

    return (
        <picture>
            <img {...props} alt={alt} className="aspect-video w-full rounded-md border border-border bg-muted" />
        </picture>
    )
}
