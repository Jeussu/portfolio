import type { Metadata } from "next"

import { PROFILE } from "@/lib/data"

export const DEFAULT_TITLE = `${PROFILE.name} | ${PROFILE.title}`
export const SITE_NAME = `${PROFILE.name} Portfolio`

// Per-page metadata: canonical URL plus Open Graph and Twitter tags that match the page instead of the home page.
export function pageMetadata({
    title,
    description,
    path,
    ownImage = false,
}: {
    title?: string
    description: string
    path: string
    // The page has its own opengraph-image and twitter-image files. Next.js finds them when no image is set here.
    ownImage?: boolean
}): Metadata {
    const fullTitle = title ? `${title} | ${PROFILE.name}` : DEFAULT_TITLE
    const image = { alt: `${PROFILE.name}, ${PROFILE.title}`, width: 1200, height: 630 }

    return {
        title: title ?? { absolute: DEFAULT_TITLE },
        description,
        alternates: { canonical: path },
        openGraph: {
            type: "website",
            locale: "en_US",
            siteName: SITE_NAME,
            title: fullTitle,
            description,
            url: path,
            // A page-level openGraph object replaces the root one, so the shared image is listed explicitly.
            ...(!ownImage && { images: [{ ...image, url: "/opengraph-image" }] }),
        },
        twitter: {
            card: "summary_large_image",
            title: fullTitle,
            description,
            ...(!ownImage && { images: [{ ...image, url: "/twitter-image" }] }),
        },
    }
}
