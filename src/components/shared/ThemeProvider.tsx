"use client"

import { useSyncExternalStore } from "react"
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes"

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    return (
        <NextThemesProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem={false}
            // globals.css sets it, which also works without JavaScript.
            enableColorScheme={false}
            disableTransitionOnChange
        >
            <ThemeColor />
            {children}
        </NextThemesProvider>
    )
}

const subscribe = () => () => {}

// Colors the browser's own bar like the page. It follows the theme button, which a media query for the system's theme
// could not. The server does not know a saved theme, so the first render uses the default one everywhere.
function ThemeColor() {
    const { resolvedTheme } = useTheme()
    const hydrated = useSyncExternalStore(
        subscribe,
        () => true,
        () => false
    )

    return <meta name="theme-color" content={hydrated && resolvedTheme === "light" ? "#f9fafb" : "#0c0d0e"} />
}
