import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { SmoothScroll } from "@/components/site/smooth-scroll"
import ScrollLockedVideoHero from "@/components/ui/scroll-locked-video-hero"
import { media, profile, projects } from "@/lib/site"

export const metadata: Metadata = {
  title: "Hero demo",
  robots: { index: false, follow: false },
}

export default function DemoOne() {
  return (
    <>
      <header className="demo-header wrap">
        <Link href="/" className="text-link"><ArrowLeft size={18} aria-hidden="true" />Back to portfolio</Link>
        <span className="kicker">Hero demo</span>
      </header>
      <main className="demo-page">
        <SmoothScroll>
          <ScrollLockedVideoHero
            title={profile.heroTitle}
            eyebrow={profile.role}
            videoSrc={media.heroVideo}
            posterSrc={media.heroPoster}
            backgroundSrc={media.heroBackdrop}
            projects={projects}
          />
        </SmoothScroll>
      </main>
    </>
  )
}