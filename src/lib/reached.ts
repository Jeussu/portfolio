/**
 * Reports how many of the elements have reached a line on the screen, at the start and whenever that changes. The line is
 * given by its distance from the bottom edge. Returns a function that stops it.
 *
 * The observed area is everything above the line, however far up, so the count is also right after a jump to another part
 * of the page.
 */
export function observeReached(elements: Iterable<Element>, fromBottom: `${number}%`, onChange: (count: number) => void) {
    const reached = new Set<Element>()
    const observer = new IntersectionObserver(
        (entries) => {
            for (const { isIntersecting, target } of entries) {
                if (isIntersecting) reached.add(target)
                else reached.delete(target)
            }
            onChange(reached.size)
        },
        { rootMargin: `1000000px 0px -${fromBottom}` }
    )
    for (const element of elements) observer.observe(element)
    return () => observer.disconnect()
}
