/// <reference types="react/canary" />
import { ViewTransition } from "react"

import { SHOWCASE } from "@/lib/data"
import { staticImageProps } from "@/lib/image"
import { cn } from "@/lib/utils"

const PAGE_WIDTH = "(min-width: 96rem) 94rem, (min-width: 80rem) 78rem, (min-width: 64rem) 62rem, 46rem"

type ScreenProps = {
    // File name in public/images/thuy-nga, without "-phone" and the extension.
    id: string
    alt: string
    // Width of the image from 48rem on, as in the sizes attribute.
    sizes?: string
    // For a screen that is visible as soon as the page opens. Any other one loads when the visitor gets close to it.
    priority?: boolean
}

// Phones get a capture made at 390 px, because a scaled-down desktop screen would be unreadable there.
export function Screen({ id, alt, sizes = PAGE_WIDTH, priority = false }: ScreenProps) {
    const file = `/images/thuy-nga/${id}`
    const wide = staticImageProps({
        src: `${file}.webp`,
        alt,
        width: 1920,
        height: 1200,
        sizes,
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
            <img
                {...phone}
                alt={alt}
                loading={priority ? "eager" : "lazy"}
                fetchPriority={priority ? "high" : undefined}
                className="h-full w-full object-cover object-top"
            />
        </picture>
    )
}

// The box has the size of the screen in it, so nothing moves when the image loads.
export function ScreenFrame({ className, children }: { className?: string; children: React.ReactNode }) {
    return (
        <div
            className={cn(
                "relative mx-auto aspect-[390/620] max-w-sm overflow-hidden rounded-lg border border-border bg-muted md:aspect-[8/5] md:max-w-none",
                className
            )}
        >
            {children}
        </div>
    )
}

export function WebsiteScreen({ sizes, priority }: Pick<ScreenProps, "sizes" | "priority">) {
    const website = SHOWCASE.views.find(({ id }) => id === "website")
    return (
        <WebsiteTransition>
            <ScreenFrame>
                <Screen id="website" alt={website?.alt ?? ""} sizes={sizes} priority={priority} />
            </ScreenFrame>
        </WebsiteTransition>
    )
}

/*
 * The screen of the public website is on several pages. The browser moves it from one
 * place to the other when a visitor follows a link between them. ViewTransition comes with the React version inside
 * Next.js; the types are still in the canary file.
 */
export function WebsiteTransition({ children }: { children: React.ReactNode }) {
    return (
        <ViewTransition name="thuy-nga-website" share="morph" default="none">
            {children}
        </ViewTransition>
    )
}
