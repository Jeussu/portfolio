// One large entry: a title and its text next to a wide image or diagram.
export function Feature({ title, visual, children }: { title: string; visual: React.ReactNode; children: React.ReactNode }) {
    return (
        <article className="grid gap-x-12 gap-y-8 border-t border-border py-10 lg:grid-cols-[21rem_minmax(0,1fr)] lg:py-14">
            <div>
                <h2 className="text-balance text-title">{title}</h2>
                {children}
            </div>
            {/* Without the wrapper, an image with a fixed ratio would grow with the height of the text. */}
            <div>{visual}</div>
        </article>
    )
}
