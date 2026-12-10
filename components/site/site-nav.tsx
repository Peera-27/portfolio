import { ArrowUpRight } from "lucide-react"
import { profile } from "@/lib/site"

const links = [
  { href: "#projects", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
]

export function SiteNav() {
  return (
    <>
      <a href="#top" className="skip-link">Skip to content</a>
      <header className="site-header">
        <nav className="wrap site-nav" aria-label="Main navigation">
          <a href="#top" className="wordmark" aria-label={`${profile.nameEn} home`}>
            <span className="wordmark-icon" aria-hidden="true">P</span>{profile.nickname}<span className="wordmark-period">.</span>
          </a>
          <ul className="nav-links">
            {links.map(({ href, label }) => <li key={href}><a href={href}>{label}</a></li>)}
          </ul>
          <a href="#contact" className="nav-contact">Contact <ArrowUpRight size={16} aria-hidden="true" /></a>
        </nav>
      </header>
    </>
  )
}
