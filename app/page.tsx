import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react"

import { About } from "@/components/site/about"
import { Contact } from "@/components/site/contact"
import { PortfolioScene } from "@/components/site/portfolio-scene"
import { Projects } from "@/components/site/projects"
import { ScenePanel } from "@/components/site/scene-panel"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteNav } from "@/components/site/site-nav"
import { Skills } from "@/components/site/skills"
import { profile, projects } from "@/lib/site"

export default function Home() {
  const [firstName, ...surname] = profile.nameEn.split(" ")

  return (
    <div className="portfolio-world">
      <SiteNav />
      <PortfolioScene />
      <main id="top" tabIndex={-1}>
        <section className="hero wrap" aria-labelledby="hero-title" data-enter>
          <div className="hero-main">
            <div className="hero-copy">
              <p className="kicker hero-role"><span />{profile.role}</p>
              <h1 id="hero-title">{firstName} <span>{surname.join(" ")}<span className="red">.</span></span></h1>
              <p className="hero-description">
                I build web apps from the database schema to the last pixel. Computer science student based in Bangkok.
              </p>
              <div className="hero-actions">
                <a className="button" href="#projects">Explore projects <ArrowDown size={18} aria-hidden="true" /></a>
                <a className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer">
                  GitHub <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
            </div>
            <ScenePanel chapter="intro">
              <span className="kicker world-hint" aria-hidden="true">
                <span>Move to rotate</span><span>Drag to rotate</span>
              </span>
            </ScenePanel>
          </div>
          <div className="hero-bar kicker">
            <span><MapPin size={15} aria-hidden="true" />{profile.location}</span>
            <span className="hero-project-count">{projects.length} projects in this portfolio</span>
            <a href="#contact"><span className="status-dot" />{profile.status}<ArrowUpRight size={15} aria-hidden="true" /></a>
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
