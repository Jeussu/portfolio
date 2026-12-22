import { type ClassValue, clsx } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// Without this, tailwind-merge reads the custom sizes from globals.css as text colors and drops them.
const twMerge = extendTailwindMerge({
    extend: { theme: { text: ["display", "title", "heading", "lead"] } },
})

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}
