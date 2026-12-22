import { Button } from "@/components/ui/button"
import { PROFILE } from "@/lib/data"

export function Closing() {
    return (
        <section aria-labelledby="closing-heading" className="border-t border-border">
            <div className="container mx-auto flex flex-col items-start gap-6 px-4 py-16 lg:flex-row lg:items-center lg:justify-between lg:py-20">
                <h2 id="closing-heading" className="max-w-[40rem] text-balance text-title">
                    Open to full-stack .NET roles with a backend focus.
                </h2>
                <Button asChild size="lg">
                    <a href={`mailto:${PROFILE.email}`}>Email {PROFILE.email}</a>
                </Button>
            </div>
        </section>
    )
}
