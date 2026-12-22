import { getImageProps } from "next/image"
import Link from "next/link"

import { RequestTrace } from "@/components/home/request-trace"
import { Button } from "@/components/ui/button"
import { PROFILE } from "@/lib/data"

// The portrait is static, so it uses the optimized URLs without shipping the <Image> client runtime.
const { props: portrait } = getImageProps({ src: "/images/avatar.jpg", alt: "", width: 64, height: 64, loading: "eager" })

export function Hero() {
    return (
        <section className="container mx-auto grid gap-14 px-4 pb-16 pt-8 sm:pt-14 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-20">
            <div>
                <div className="flex items-center gap-4">
                    <picture>
                        <img {...portrait} alt="" className="h-16 w-16 rounded-full object-cover" />
                    </picture>
                    <p className="text-lg font-medium">{PROFILE.name}</p>
                </div>
                <h1 className="mt-6 text-balance text-display">{PROFILE.title}</h1>
                <p className="mt-5 max-w-[34rem] text-pretty text-lead text-muted-foreground">{PROFILE.tagline}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                    <Button asChild size="lg">
                        <Link href="/case-studies">Read case studies</Link>
                    </Button>
                    <Button asChild size="lg" variant="outline">
                        <a href={PROFILE.cvLink} target="_blank" rel="noopener noreferrer">
                            View resume
                            <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                    </Button>
                </div>
            </div>
            <RequestTrace />
        </section>
    )
}
