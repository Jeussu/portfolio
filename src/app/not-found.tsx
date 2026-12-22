import Link from "next/link"

import { StoppedRequest } from "@/components/shared/stopped-request"
import { Button } from "@/components/ui/button"
import { TextLink } from "@/components/ui/text-link"

export default function NotFound() {
    return (
        <StoppedRequest
            title="This page does not exist"
            text="The address may contain a typo, or the page was renamed or removed."
            nodes={["Your browser", "This website", "Its list of pages", "The page you asked for"]}
        >
            <Button asChild size="lg">
                <Link href="/">Go to the home page</Link>
            </Button>
            <TextLink href="/case-studies">Case studies</TextLink>
            <TextLink href="/contact">Contact</TextLink>
        </StoppedRequest>
    )
}
