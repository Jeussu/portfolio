"use client"

import { useEffect, useRef, useState } from "react"

import { Button } from "@/components/ui/button"

// Shows its children (a still image) until the visitor asks for the clip. The video element does not exist before that,
// so nothing of it is downloaded.
export function Walkthrough({ children }: { children: React.ReactNode }) {
    const [open, setOpen] = useState(false)
    const videoRef = useRef<HTMLVideoElement>(null)

    useEffect(() => {
        const video = videoRef.current
        if (!open || !video) return

        video.focus({ preventScroll: true })
        // On phones the frame has just become lower. If its top was above the screen, the clip would be there too.
        if (!window.matchMedia("(min-width: 48rem)").matches) {
            video.scrollIntoView({ block: "nearest", behavior: "instant" })
        }
        // Rejected when the browser blocks playback; the native controls are there in any case.
        video.play().catch(() => {})

        // Pause when another view is chosen or the visitor scrolls on. Until the clip was on screen once, the page may
        // still be scrolling to it.
        let wasVisible = false
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) wasVisible = true
            else if (wasVisible) video.pause()
        })
        observer.observe(video)
        return () => observer.disconnect()
    }, [open])

    if (open) {
        return (
            <video
                ref={videoRef}
                src="/videos/thuy-nga-walkthrough.mp4"
                poster="/images/thuy-nga/walkthrough-poster.webp"
                preload="none"
                controls
                muted
                playsInline
                aria-label="Walkthrough of the public website: scrolling through the home page and opening a wedding service"
                className="h-full w-full scroll-mt-15 object-contain -outline-offset-2"
            />
        )
    }

    return (
        <>
            {children}
            <Button size="lg" onClick={() => setOpen(true)} className="absolute inset-0 m-auto w-fit gap-2.5 px-5">
                <svg aria-hidden viewBox="0 0 12 14" className="h-3.5 w-3 fill-current">
                    <path d="M0 0v14l12-7z" />
                </svg>
                Play the 10-second walkthrough
            </Button>
        </>
    )
}
