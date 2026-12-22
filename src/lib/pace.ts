// A request waits a moment at every node, then moves on to the next one. A leg is both together.
const STOP_MS = 150
const HOP_MS = 400
export const LEG_MS = STOP_MS + HOP_MS

// Where a request is after the given time, in node units, when it visits the nodes in `stops` one after the other.
export function positionAt(ms: number, stops: number[]) {
    const leg = Math.min(Math.floor(ms / LEG_MS), stops.length - 2)
    const t = Math.min(Math.max((ms - leg * LEG_MS - STOP_MS) / HOP_MS, 0), 1)
    const eased = t * t * (3 - 2 * t)
    return stops[leg] + (stops[leg + 1] - stops[leg]) * eased
}
