import { ArrowUp } from "lucide-react"
import { profile } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <p>© {new Date().getFullYear()} {profile.nameEn}</p>
        <a href="#top" className="text-link">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
      </div>
    </footer>
  )
}