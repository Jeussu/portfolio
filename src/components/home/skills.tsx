import { SkillMap } from "@/components/home/skill-map"
import { DOMAIN_KNOWLEDGE, SKILLS } from "@/lib/data"

const GROUPS = [
    { title: "Backend and data", skills: [...SKILLS.backend, ...SKILLS.data] },
    { title: "Frontend and desktop", skills: [...SKILLS.frontend, ...SKILLS.desktop] },
    { title: "Integration, delivery, and testing", skills: [...SKILLS.integration, ...SKILLS.testing] },
    { title: "AI-assisted development", skills: SKILLS.ai },
]

export function Skills() {
    return (
        <section aria-labelledby="skills-heading" className="container mx-auto px-4 py-20 lg:py-28">
            <h2 id="skills-heading" className="text-balance text-title">
                Skills, and where I used them
            </h2>
            <SkillMap groups={GROUPS} />
            <p className="mt-10 max-w-[44rem] text-pretty text-muted-foreground">{DOMAIN_KNOWLEDGE}</p>
        </section>
    )
}
