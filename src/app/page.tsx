import type { Metadata } from "next"

import { Hero } from "@/components/home/hero"
import { ImpactMetrics } from "@/components/home/impact-metrics"
import { ReportTrace } from "@/components/home/report-trace"
import { Showcase } from "@/components/home/showcase"
import { Skills } from "@/components/home/skills"
import { FeaturedProjects } from "@/components/home/featured-projects"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
    description:
        "Portfolio of Do The Vinh, a Fullstack .NET Developer (backend-focused) with 4+ years of .NET experience (mainly ERP/logistics) and end-to-end delivery of a production ASP.NET Core + Next.js platform.",
    path: "/",
})

export default function Home() {
  return (
    <>
      <Hero />
      <ImpactMetrics />
      <ReportTrace />
      <Showcase />
      <Skills />
      <FeaturedProjects />
    </>
  )
}
