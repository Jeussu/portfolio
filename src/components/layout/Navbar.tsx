"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { Menu, X } from "lucide-react"

import { ThemeToggle } from "@/components/shared/ThemeToggle"
import { PROFILE } from "@/lib/data"
import { cn } from "@/lib/utils"

const navItems = [
    { name: "Case studies", href: "/case-studies" },
    { name: "Projects", href: "/projects" },
    { name: "Experience", href: "/experience" },
    { name: "Contact", href: "/contact" },
]

const MENU_ID = "mobile-menu"

export function Navbar() {
    const pathname = usePathname()
    // The menu belongs to the page it was opened on, so any navigation closes it, including back and forward.
    const [openOn, setOpenOn] = useState<string | null>(null)
    const isOpen = openOn === pathname
    const menuButtonRef = useRef<HTMLButtonElement>(null)

    const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)
    const ariaCurrent = (href: string) => (pathname === href ? "page" : isActive(href) ? "true" : undefined)

    const closeMenu = () => {
        setOpenOn(null)
        menuButtonRef.current?.focus()
    }

    useEffect(() => {
        if (!isOpen) return

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key !== "Escape") return
            setOpenOn(null)
            menuButtonRef.current?.focus()
        }
        document.addEventListener("keydown", onKeyDown)
        return () => document.removeEventListener("keydown", onKeyDown)
    }, [isOpen])

    return (
        <header className="sticky top-0 z-50 border-b border-border bg-background [view-transition-name:site-header]">
            <nav aria-label="Main" className="container mx-auto flex h-14 items-center justify-between gap-6 px-4">
                <Link
                    href="/"
                    className="inline-flex h-11 items-center font-semibold tracking-tight transition-colors hover:text-primary active:text-primary/80"
                >
                    {PROFILE.name}
                </Link>

                <div className="flex items-center gap-1 md:gap-3">
                    <ul className="mr-2 hidden h-14 items-center gap-6 text-sm font-medium md:flex">
                        {navItems.map((item) => (
                            <li key={item.href} className="h-full">
                                <Link
                                    href={item.href}
                                    aria-current={ariaCurrent(item.href)}
                                    className={cn(
                                        "relative flex h-full items-center transition-colors hover:text-foreground active:text-foreground/70",
                                        isActive(item.href)
                                            ? "text-foreground after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-primary"
                                            : "text-muted-foreground"
                                    )}
                                >
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <ThemeToggle />
                    <ResumeLink className="hidden h-11 items-center text-sm md:inline-flex" />
                    <button
                        ref={menuButtonRef}
                        type="button"
                        onClick={() => setOpenOn(isOpen ? null : pathname)}
                        aria-expanded={isOpen}
                        aria-controls={MENU_ID}
                        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
                        className="-mr-2.5 inline-flex h-11 w-11 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground active:bg-accent/60 md:hidden"
                    >
                        {isOpen ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
                    </button>
                </div>

                <div
                    id={MENU_ID}
                    hidden={!isOpen}
                    className="absolute inset-x-0 top-full border-y border-border bg-background md:hidden"
                >
                    <ul className="container mx-auto px-4 py-2">
                        {navItems.map((item) => (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    onClick={closeMenu}
                                    aria-current={ariaCurrent(item.href)}
                                    className={cn(
                                        "flex h-12 items-center border-l-2 pl-4 font-medium transition-colors hover:text-foreground active:bg-accent",
                                        isActive(item.href)
                                            ? "border-primary text-foreground"
                                            : "border-transparent text-muted-foreground"
                                    )}
                                >
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                        <li>
                            <ResumeLink className="flex h-12 items-center pl-[1.125rem]" />
                        </li>
                    </ul>
                </div>
            </nav>
        </header>
    )
}

function ResumeLink({ className }: { className?: string }) {
    return (
        <a
            href={PROFILE.cvLink}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
                "font-medium text-foreground underline decoration-input underline-offset-4 transition-colors hover:decoration-primary active:text-foreground/70",
                className
            )}
        >
            Resume
            <span className="sr-only"> (opens in a new tab)</span>
        </a>
    )
}
