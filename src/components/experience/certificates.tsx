import { CertificateDialog } from "@/components/experience/certificate-dialog"
import { CERTIFICATES } from "@/lib/data"
import { staticImageProps } from "@/lib/image"

export function Certificates() {
    return (
        <ul className="mt-6 max-w-[52rem] border-b border-border">
            {CERTIFICATES.map(({ title, issuer, date, description, image, width, height }) => (
                <li key={title} className="border-t border-border">
                    <CertificateDialog
                        title={title}
                        href={image}
                        trigger={
                            <>
                                <Picture
                                    src={image}
                                    alt=""
                                    width={width}
                                    height={height}
                                    sizes="8rem"
                                    widths={[128, 256, 384]}
                                    className="h-[4.5rem] w-24 rounded-sm border border-border bg-muted object-contain sm:h-24 sm:w-32"
                                />
                                <span>
                                    <span className="block font-medium underline decoration-input underline-offset-4 transition-colors group-hover/certificate:decoration-primary group-active/certificate:text-foreground/70">
                                        {title}
                                    </span>
                                    <span className="mt-1 block text-sm text-muted-foreground">
                                        {issuer}, <span className="whitespace-nowrap font-mono">{date}</span>
                                    </span>
                                    <span className="mt-2 block text-pretty text-sm text-muted-foreground">{description}</span>
                                </span>
                            </>
                        }
                    >
                        <Picture
                            src={image}
                            alt={`Certificate: ${title}, ${issuer}`}
                            width={width}
                            height={height}
                            sizes="(min-width: 68rem) 61rem, calc(100vw - 4rem)"
                            widths={[750, 1080, 1920]}
                            className="mx-auto h-auto max-h-[calc(100dvh-12rem)] w-auto max-w-full"
                        />
                        <p className="text-sm">
                            {title}
                            <span className="block text-muted-foreground">
                                {issuer}, {date}
                            </span>
                        </p>
                    </CertificateDialog>
                </li>
            ))}
        </ul>
    )
}

function Picture({ className, ...image }: Parameters<typeof staticImageProps>[0] & { className: string }) {
    return (
        <picture>
            <img {...staticImageProps(image)} alt={image.alt} className={className} />
        </picture>
    )
}
