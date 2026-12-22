import { PROFILE } from "@/lib/data"
import { socialImage, SocialRail } from "@/lib/social-image"

export { contentType, size } from "@/lib/social-image"

export const alt = `${PROFILE.name}, ${PROFILE.title}`

export default function OpengraphImage() {
    return socialImage({ title: PROFILE.name, text: PROFILE.title, children: <SocialRail /> })
}
