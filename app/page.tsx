import { ArrowDown } from "lucide-react"
import type { Viewport } from "next"

import { About } from "@/components/site/about"
import { Contact } from "@/components/site/contact"
import { HeroFeature } from "@/components/site/hero-feature"
import { Projects } from "@/components/site/projects"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteNav } from "@/components/site/site-nav"
import { Skills } from "@/components/site/skills"
import { profile, projects } from "@/lib/site"

export const viewport: Viewport = {
  themeColor: "#f6f3ed",
  colorScheme: "light",
}

export default function Home() {
  const featured = projects.flatMap(({ id, title, screenshot, demo }) =>
    screenshot && demo ? [{ id, title, screenshot, demo }] : [],
  )

  return (
    <div className="portfolio">
      <SiteNav />
      <main id="top" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title" data-enter>
          <div className="wrap hero-main">
            <div className="hero-copy">
              <p className="kicker hero-role">{profile.role} <span aria-hidden="true">/</span> {profile.location}</p>
              <h1 id="hero-title">
                <span><span>From schema</span></span>{" "}
                <span><span>to the last <strong className="hero-pixel">pixel.</strong></span></span>
              </h1>
              <p className="hero-description">
                I’m {profile.nameEn}, a computer science student who builds web apps end to end.
              </p>
              <a className="button hero-explore" href="#projects">Explore projects <ArrowDown size={17} aria-hidden="true" /></a>
            </div>
            {featured.length > 0 && <HeroFeature projects={featured} />}
          </div>
        </section>
        <Projects />
        <About />
        <Skills />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  )
}
