import { readFile } from "node:fs/promises"
import { join } from "node:path"

import { THUY_NGA } from "@/lib/data"
import { caseStudyBy, socialImage } from "@/lib/social-image"

export { contentType, size } from "@/lib/social-image"

export const alt = `${THUY_NGA.name}, ${caseStudyBy}, with the top of its website`

export default async function OpengraphImage() {
    // The image renderer does not read WebP, so this is a JPEG copy of the top of the website screenshot. It is low
    // enough to keep the finished image below 600 KB, the most that WhatsApp accepts for a preview.
    const screenshot = await readFile(join(process.cwd(), "src/app/case-studies/thuy-nga-wedding/social-screenshot.jpg"))

    return socialImage({
        title: THUY_NGA.name,
        text: caseStudyBy,
        children: (
            // eslint-disable-next-line @next/next/no-img-element
            <img
                src={`data:image/jpeg;base64,${screenshot.toString("base64")}`}
                alt=""
                width={1056}
                height={286}
                style={{ borderRadius: "14px 14px 0 0" }}
            />
        ),
    })
}
