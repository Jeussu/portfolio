"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"

export function ThemeToggle() {
    const { setTheme, resolvedTheme } = useTheme()

    return (
        <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className="text-muted-foreground"
            aria-label="Toggle theme"
        >
            <Sun className="h-5 w-5 dark:hidden" aria-hidden />
            <Moon className="hidden h-5 w-5 dark:block" aria-hidden />
        </Button>
    )
}
