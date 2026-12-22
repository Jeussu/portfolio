"use client"

import { useState, type FocusEvent, type PointerEvent } from "react"

import { SKILL_USE, WORK, type Skill, type WorkId } from "@/lib/data"
import { cn } from "@/lib/utils"

type Choice = { type: "skill"; id: Skill } | { type: "work"; id: WorkId }

const same = (a: Choice | null, b: Choice) => a?.type === b.type && a.id === b.id

// Lists the work and the skills. Pointing at one side, or pressing it, marks what belongs to it on the other side.
export function SkillMap({ groups }: { groups: { title: string; skills: readonly Skill[] }[] }) {
    // Pressed choices stay until they are pressed again; pointing or tabbing to an item only previews it.
    const [pressed, setPressed] = useState<Choice | null>(null)
    const [preview, setPreview] = useState<Choice | null>(null)
    const active = preview ?? pressed

    const isMarked = (work: WorkId, skill: Skill) =>
        active !== null && (active.type === "work" ? active.id === work : active.id === skill) && !!SKILL_USE[skill]?.includes(work)

    const toggle = (choice: Choice) => ({
        type: "button" as const,
        "aria-pressed": same(pressed, choice),
        onClick: () => {
            setPressed(same(pressed, choice) ? null : choice)
            setPreview(null)
        },
        // A tap also reports a pointer and a focus. It only presses the item, so that a second tap clears it.
        onPointerEnter: (event: PointerEvent) => event.pointerType === "mouse" && setPreview(choice),
        onPointerLeave: () => setPreview(null),
        onFocus: (event: FocusEvent) => event.currentTarget.matches(":focus-visible") && setPreview(choice),
        onBlur: () => setPreview(null),
    })

    return (
        <div className="mt-8 flex flex-col lg:grid lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-16">
            {/* On small screens the two blocks inside join the outer column, so the answer can stick above all skills. */}
            <div className="contents lg:sticky lg:top-24 lg:block lg:self-start">
                <ul className="border-t border-border">
                    {WORK.map(({ id, name, note }) => {
                        const choice: Choice = { type: "work", id }
                        const marked = active?.type === "work" ? active.id === id : !!active && isMarked(id, active.id)
                        return (
                            <li key={id} className="border-b border-border">
                                <button
                                    {...toggle(choice)}
                                    className="group flex min-h-11 w-full flex-wrap items-baseline justify-between gap-x-4 py-2.5 text-left"
                                >
                                    <span className={cn("font-medium", itemStyle(marked, active !== null))}>{name}</span>
                                    <span className="text-sm text-muted-foreground">{note}</span>
                                </button>
                            </li>
                        )
                    })}
                </ul>
                <p
                    aria-hidden
                    className="sticky top-14 z-10 flex min-h-20 items-center border-b border-border bg-background py-3 text-pretty lg:static lg:mt-2 lg:border-0"
                >
                    {active ? describe(active) : "Select a skill to see where I used it, or select work to see its skills."}
                </p>
            </div>

            <div className="mt-4 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:mt-0">
                {groups.map(({ title, skills }) => (
                    <div key={title}>
                        <h3 className="font-medium">{title}</h3>
                        <ul className="mt-2 flex flex-wrap gap-x-5">
                            {skills.map((skill) => {
                                const choice: Choice = { type: "skill", id: skill }
                                const marked =
                                    active?.type === "skill" ? active.id === skill : !!active && isMarked(active.id, skill)
                                return (
                                    <li key={skill}>
                                        {SKILL_USE[skill] ? (
                                            <button
                                                {...toggle(choice)}
                                                className="group flex min-h-8 items-center text-left pointer-coarse:min-h-11"
                                            >
                                                <span className={itemStyle(marked, active !== null)}>{skill}</span>
                                            </button>
                                        ) : (
                                            <span
                                                className={cn(
                                                    "flex min-h-8 items-center transition-colors pointer-coarse:min-h-11",
                                                    active && "text-muted-foreground"
                                                )}
                                            >
                                                {skill}
                                            </span>
                                        )}
                                    </li>
                                )
                            })}
                        </ul>
                    </div>
                ))}
            </div>

            {/* Previews are not announced, only choices the visitor pressed. */}
            <p role="status" className="sr-only">
                {pressed && describe(pressed)}
            </p>
        </div>
    )
}

// Dotted lines set these toggles apart from the links on the page, which have solid ones.
function itemStyle(marked: boolean, anyActive: boolean) {
    return cn(
        "underline decoration-input decoration-dotted decoration-1 underline-offset-[5px] transition-colors group-hover:decoration-primary group-active:text-foreground/70",
        marked && "decoration-primary decoration-solid decoration-2",
        anyActive && !marked && "text-muted-foreground"
    )
}

function describe(choice: Choice) {
    if (choice.type === "skill") {
        const names = WORK.filter(({ id }) => SKILL_USE[choice.id]?.includes(id)).map(({ name }) => name)
        return `${choice.id}. Used in: ${names.join(", ")}.`
    }
    const skills = (Object.keys(SKILL_USE) as Skill[]).filter((skill) => SKILL_USE[skill]?.includes(choice.id))
    return `${WORK.find(({ id }) => id === choice.id)?.name}: ${skills.length} skills marked.`
}
