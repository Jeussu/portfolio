import { LayerPath } from "@/components/shared/layer-path"
import { PageBody, PageHeader } from "@/components/shared/page-header"

type StoppedRequestProps = {
    title: string
    text: string
    // Four nodes. The request stops at the third one.
    nodes: string[]
    // Where to go from here.
    children: React.ReactNode
}

// The page for a request that did not arrive, used for addresses that do not exist and for errors.
export function StoppedRequest({ title, text, nodes, children }: StoppedRequestProps) {
    return (
        <PageBody className="grid gap-x-16 gap-y-14 lg:grid-cols-2 lg:items-center lg:py-28">
            <PageHeader title={title} intro={text}>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">{children}</div>
            </PageHeader>
            <LayerPath layers={nodes} depth={2} lastMissing />
        </PageBody>
    )
}
