import { ViewSwitch } from "@/components/home/view-switch"
import { Walkthrough } from "@/components/home/walkthrough"
import { TextLink } from "@/components/ui/text-link"
import { PROJECTS, SHOWCASE, THUY_NGA_LINKS, type ShowcaseView } from "@/lib/data"
import { staticImageProps } from "@/lib/image"
import { cn } from "@/lib/utils"

// CSS alone shows the checked view, so the switch also works before and without JavaScript.
const SHOWN_WHEN_CHECKED: Record<ShowcaseView["id"], string> = {
    website: "group-has-[[value=website]:checked]:block",
    leads: "group-has-[[value=leads]:checked]:block",
    quotations: "group-has-[[value=quotations]:checked]:block",
    payments: "group-has-[[value=payments]:checked]:block",
    calendar: "group-has-[[value=calendar]:checked]:block",
}

export function Showcase() {
    const { title, intro, views } = SHOWCASE
    const note = PROJECTS.find(({ slug }) => slug === "thuy-nga-wedding")?.linkNote

    return (
        <section aria-labelledby="showcase-heading" className="group container mx-auto px-4 py-20 lg:py-28">
            <div className="max-w-3xl">
                <h2 id="showcase-heading" className="text-balance text-title">
                    {title}
                </h2>
                <p className="mt-4 text-pretty text-lead text-muted-foreground">{intro}</p>
            </div>

            <div className="mt-8">
                <ViewSwitch
                    legend="Screens"
                    name="showcase-view"
                    options={views}
                    className="flex-wrap gap-x-5 max-sm:border-b-0 sm:gap-x-7"
                />
            </div>

            {views.map((view) => (
                <figure key={view.id} className={cn("mt-5 hidden", SHOWN_WHEN_CHECKED[view.id])}>
                    {/* The box has the size of the image, so nothing moves when it loads or when the clip replaces it. */}
                    <div className="relative mx-auto aspect-[390/620] max-w-sm overflow-hidden rounded-lg border border-border bg-muted md:aspect-[8/5] md:max-w-none">
                        {view.id === "website" ? (
                            <Walkthrough>
                                <Screen view={view} />
                            </Walkthrough>
                        ) : (
                            <Screen view={view} />
                        )}
                    </div>
                    {/* The minimum height keeps the links below in place when a longer caption is chosen. */}
                    <figcaption className="mt-4 flex min-h-24 flex-wrap content-start items-baseline justify-between gap-x-8 gap-y-1 md:min-h-12 md:flex-nowrap">
                        <span className="text-pretty">{view.caption}</span>
                        {view.demoData && <span className="shrink-0 text-sm text-muted-foreground">Demo data</span>}
                    </figcaption>
                </figure>
            ))}

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
                <TextLink href={THUY_NGA_LINKS.live}>Open the live site</TextLink>
                <TextLink href={THUY_NGA_LINKS.caseStudy}>Read the case study</TextLink>
                {THUY_NGA_LINKS.showcaseRepo && (
                    <TextLink href={THUY_NGA_LINKS.showcaseRepo}>Showcase repository</TextLink>
                )}
            </div>
            <p className="mt-3 max-w-[44rem] text-sm text-muted-foreground">{note}</p>
        </section>
    )
}

// Phones get a capture made at 390 px, because a scaled-down desktop screen would be unreadable there.
function Screen({ view: { id, alt } }: { view: ShowcaseView }) {
    const file = `/images/thuy-nga/${id}`
    const wide = staticImageProps({
        src: `${file}.webp`,
        alt,
        width: 1920,
        height: 1200,
        sizes: "(min-width: 96rem) 94rem, (min-width: 80rem) 78rem, (min-width: 64rem) 62rem, 46rem",
        widths: [828, 1200, 1920],
    })
    const phone = staticImageProps({
        src: `${file}-phone.webp`,
        alt,
        width: 780,
        height: 1240,
        sizes: "(min-width: 26rem) 24rem, calc(100vw - 2rem)",
        widths: [384, 750],
    })

    return (
        <picture>
            <source media="(min-width: 48rem)" srcSet={wide.srcSet} sizes={wide.sizes} width={1920} height={1200} />
            <img {...phone} alt={alt} className="h-full w-full object-cover object-top" />
        </picture>
    )
}
