import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"

import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { MotionProvider } from "@/components/shared/MotionProvider"
import { ThemeProvider } from "@/components/shared/ThemeProvider"
import { PROFILE, SITE_URL } from "@/lib/data"
import { DEFAULT_TITLE, SITE_NAME } from "@/lib/metadata"

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
})

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
})

const description =
    "Portfolio of Do The Vinh, a Fullstack .NET Developer (backend-focused) with 4+ years of .NET experience (mainly ERP/logistics) and end-to-end delivery of a production ASP.NET Core + Next.js platform."

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: DEFAULT_TITLE,
        template: `%s | ${PROFILE.name}`,
    },
    description,
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "/",
        title: DEFAULT_TITLE,
        description:
            "Backend-focused full-stack .NET developer: ASP.NET Core, SQL Server, WinForms/DevExpress, ReactJS/Next.js; ERP/logistics depth and a production full-stack delivery.",
        siteName: SITE_NAME,
    },
    twitter: {
        card: "summary_large_image",
        title: DEFAULT_TITLE,
        description,
    },
}

const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    jobTitle: PROFILE.title,
    url: SITE_URL,
    sameAs: [PROFILE.linkedin, PROFILE.github],
    address: {
        "@type": "PostalAddress",
        addressLocality: "Hanoi",
        addressCountry: "VN",
    },
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        // "dark" is the server default, so the theme is right before (or without) JavaScript.
        // next-themes swaps the class before first paint when the visitor saved another choice.
        <html
            lang="en"
            className={`${geistSans.variable} ${geistMono.variable} dark`}
            suppressHydrationWarning
        >
            <body className="flex min-h-screen flex-col bg-background font-sans text-foreground antialiased">
                <a
                    href="#main"
                    className="sr-only rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-2 focus:z-[60] focus:px-4 focus:py-3"
                >
                    Skip to content
                </a>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
                />
                <ThemeProvider
                    attribute="class"
                    defaultTheme="dark"
                    enableSystem={false}
                    disableTransitionOnChange
                >
                    <MotionProvider>
                        <Navbar />
                        <main id="main" tabIndex={-1} className="flex flex-1 scroll-mt-14 flex-col outline-none">
                            {children}
                        </main>
                        <Footer />
                    </MotionProvider>
                </ThemeProvider>
            </body>
        </html>
    )
}
