/**
 * Calls onFrame with linear progress from 0 to 1 over the given time, then onDone.
 * Returns a function that cancels it. framer-motion's animate() can do this too, but adds about 5 KiB for features
 * that driving a single number does not need.
 */
export function tween(durationMs: number, onFrame: (progress: number) => void, onDone?: () => void) {
    let start: number | undefined
    let frame = requestAnimationFrame(function tick(now) {
        start ??= now
        const progress = Math.min((now - start) / durationMs, 1)
        onFrame(progress)
        if (progress < 1) frame = requestAnimationFrame(tick)
        else onDone?.()
    })
    return () => cancelAnimationFrame(frame)
}
