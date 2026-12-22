import { cn } from "@/lib/utils"

type ViewSwitchProps = {
    legend: string
    name: string
    options: readonly { id: string; name: string }[]
    // Leave both out to let the browser keep the choice; the first option is then checked at the start.
    value?: string
    onChange?: (id: string) => void
    className?: string
}

// Underlined radio buttons that choose which view is shown next to them.
export function ViewSwitch({ legend, name, options, value, onChange, className }: ViewSwitchProps) {
    return (
        <fieldset className="min-w-0">
            <legend className="text-sm text-muted-foreground">{legend}</legend>
            <div className={cn("flex border-b border-border", className)}>
                {options.map((option, index) => (
                    <label key={option.id} className="cursor-pointer">
                        <input
                            type="radio"
                            name={name}
                            value={option.id}
                            className="peer sr-only"
                            {...(onChange
                                ? { checked: option.id === value, onChange: () => onChange(option.id) }
                                : { defaultChecked: index === 0 })}
                        />
                        <span className="relative flex h-11 items-center rounded-sm text-sm font-medium text-muted-foreground after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-primary after:opacity-0 hover:text-foreground active:text-foreground/70 peer-checked:text-foreground peer-checked:after:opacity-100 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring">
                            {option.name}
                        </span>
                    </label>
                ))}
            </div>
        </fieldset>
    )
}
