import type { Metadata, Viewport } from "next"
import "./globals.css"
import { profile, siteUrl } from "@/lib/site"

const title = `${profile.nameEn} — ${profile.role}`
const description = `${profile.role} · ${profile.headline}`

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s · ${profile.nameEn}` },
  description,
  applicationName: `${profile.nameEn} Portfolio`,
  authors: [{ name: profile.nameEn, url: profile.github }],
  keywords: ["Full-stack Developer", "Computer Science", "Next.js", "React", "TypeScript", "Go", "Portfolio"],
  openGraph: { title, description, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  other: { "page-type": "service", "site-kind": "other" },
}

export const viewport: Viewport = {
  themeColor: "#171615",
  colorScheme: "dark",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-type="service" className="h-full antialiased">
      <body>{children}</body>
    </html>
  )
}