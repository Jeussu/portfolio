import { H2ALL } from "@/lib/data"
import { caseStudyBy, socialImage, SocialRail } from "@/lib/social-image"

export { contentType, size } from "@/lib/social-image"

export const alt = `${H2ALL.name}, ${caseStudyBy}`

export default function OpengraphImage() {
    return socialImage({ title: H2ALL.name, text: caseStudyBy, children: <SocialRail whole /> })
}
