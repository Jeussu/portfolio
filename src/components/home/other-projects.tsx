import { ProjectRows } from "@/components/shared/project-rows"
import { TextLink } from "@/components/ui/text-link"
import { PROJECTS } from "@/lib/data"

export function OtherProjects() {
    return (
        <section aria-labelledby="projects-heading" className="container mx-auto px-4 py-20 lg:py-28">
            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
                <h2 id="projects-heading" className="text-title">
                    Other projects
                </h2>
                <TextLink href="/projects">View all projects</TextLink>
            </div>
            <ProjectRows projects={PROJECTS.filter(({ onHome }) => onHome)} heading="h3" />
        </section>
    )
}
