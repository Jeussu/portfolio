"use client"

import { useRef, type MouseEvent } from "react"

import { Button } from "@/components/ui/button"

type CertificateDialogProps = {
    title: string
    // The full image, which is also where the link leads without JavaScript.
    href: string
    // What the visitor presses.
    trigger: React.ReactNode
    // The full image and its caption.
    children: React.ReactNode
}

// A link to an image file that opens the image in a dialog instead. The browser keeps the focus inside the open dialog,
// closes it with Escape, and does not load the image before.
export function CertificateDialog({ title, href, trigger, children }: CertificateDialogProps) {
    const linkRef = useRef<HTMLAnchorElement>(null)
    const dialogRef = useRef<HTMLDialogElement>(null)

    const open = (event: MouseEvent) => {
        // Leave "open in a new tab" to the browser.
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        dialogRef.current?.showModal()
    }

    return (
        <>
            <a
                ref={linkRef}
                href={href}
                onClick={open}
                aria-haspopup="dialog"
                className="group/certificate grid grid-cols-[6rem_minmax(0,1fr)] gap-x-5 py-5 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-x-7"
            >
                {trigger}
            </a>
            <dialog
                ref={dialogRef}
                aria-label={title}
                // Safari does not focus a link that was clicked, so the browser alone would not return the focus to it.
                onClose={() => linkRef.current?.focus()}
                // Only the area around the content belongs to the dialog element itself.
                onClick={(event) => event.target === event.currentTarget && dialogRef.current?.close()}
                className="m-auto max-h-[calc(100dvh-2rem)] w-fit max-w-[min(64rem,calc(100vw-2rem))] overflow-y-auto rounded-lg border border-border bg-card text-card-foreground opacity-0 transition-opacity duration-200 backdrop:bg-background/85 open:opacity-100 motion-reduce:transition-none starting:open:opacity-0"
            >
                <div className="flex flex-col gap-4 p-4 sm:p-5">
                    <Button variant="outline" onClick={() => dialogRef.current?.close()} className="self-end">
                        Close
                    </Button>
                    {children}
                </div>
            </dialog>
        </>
    )
}
