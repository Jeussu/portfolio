"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"

export function CopyAddress({ address }: { address: string }) {
    const [status, setStatus] = useState("")

    const copy = async () => {
        // Cleared first, so that a second copy is announced too.
        setStatus("")
        try {
            await navigator.clipboard.writeText(address)
            setStatus("Address copied.")
        } catch {
            setStatus("The browser did not allow copying. Select the address and copy it.")
        }
    }

    return (
        // The button needs JavaScript; the address next to it does not.
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 noscript:hidden">
            <Button type="button" variant="outline" size="lg" onClick={copy}>
                Copy address
            </Button>
            <p role="status">{status}</p>
        </div>
    )
}
