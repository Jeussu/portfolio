"use client"

import { StoppedRequest } from "@/components/shared/stopped-request"
import { Button } from "@/components/ui/button"

export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
    return (
        <StoppedRequest
            title="Something went wrong"
            text="The page could not be displayed, so try again or go back to the home page."
            nodes={["Your browser", "This website", "An unexpected error", "The page you asked for"]}
        >
            <Button type="button" size="lg" onClick={() => retry()}>
                Try again
            </Button>
            <Button asChild size="lg" variant="outline">
                {/* A plain link loads the home page from scratch, without anything from the page that failed. */}
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                <a href="/">Go to the home page</a>
            </Button>
        </StoppedRequest>
    )
}
