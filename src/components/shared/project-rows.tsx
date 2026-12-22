import { Button } from "@/components/ui/button"
import { TextLink } from "@/components/ui/text-link"
import type { Project } from "@/lib/data"
import { staticImageProps } from "@/lib/image"

export function ProjectRows({ projects, heading: Heading }: { projects: Project[]; heading: "h2" | "h3" }) {
    return (
        <ul className="border-b border-border">
            {projects.map(({ slug, name, summary, stack, code, demo, firstVersion, note, image }) => (
                <li
                    key={slug}
                    className="grid gap-x-12 gap-y-5 border-t border-border py-8 md:grid-cols-[minmax(0,1fr)_20rem] lg:grid-cols-[minmax(0,1fr)_24rem]"
                >
                    <div>
                        <Heading className="text-heading">{name}</Heading>
                        <p className="mt-2 max-w-[42rem] text-pretty">{summary}</p>
                        <p className="mt-2 text-sm text-muted-foreground">{stack}</p>
                        {code && (
                            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                                <Button asChild variant="outline">
                                    <a href={code} target="_blank" rel="noopener noreferrer">
                                        View code
                                        <span className="sr-only"> of {name} (opens in a new tab)</span>
                                    </a>
                                </Button>
                                {demo && (
                                    <TextLink href={demo} className="text-sm">
                                        Open demo<span className="sr-only"> of {name}</span>
                                    </TextLink>
                                )}
                                {firstVersion && (
                                    <TextLink href={firstVersion} className="text-sm">
                                        View code of the first version
                                    </TextLink>
                                )}
                            </div>
                        )}
                        {note && <p className={`${code ? "mt-3" : "mt-5"} text-sm text-muted-foreground`}>{note}</p>}
                    </div>
                    {image && <Screenshot {...image} />}
                </li>
            ))}
        </ul>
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
