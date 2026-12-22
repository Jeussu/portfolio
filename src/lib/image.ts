import { getImageProps } from "next/image"

type StaticImage = { src: string; alt: string; width: number; height: number; sizes: string; widths: number[] }

/**
 * Attributes for a lazy <img> with optimized URLs, without the client runtime of <Image>. By default Next.js lists up to
 * 16 widths, and the page carries that list twice (markup and React payload), so only the given widths are kept. They
 * have to be sizes that Next.js generates.
 */
export function staticImageProps({ widths, ...image }: StaticImage) {
    const { props } = getImageProps(image)
    const srcSet = props.srcSet
        ?.split(", ")
        .filter((candidate) => widths.some((width) => candidate.endsWith(` ${width}w`)))
        .join(", ")
    if (!srcSet) throw new Error(`No generated width matches ${widths.join(", ")} for ${image.src}`)

    return { ...props, srcSet }
}
