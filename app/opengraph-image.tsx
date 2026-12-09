import { ImageResponse } from "next/og"
import { profile } from "@/lib/site"

export const alt = `${profile.nameEn} — ${profile.role}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#171615",
        color: "#f7f3ed",
        padding: "72px 80px",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, color: "#ff604b", fontSize: 24, letterSpacing: 5, textTransform: "uppercase" }}>
          <span style={{ width: 38, height: 2, background: "#ff604b" }} />
          {profile.role}
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 98, fontWeight: 800, letterSpacing: -6, lineHeight: 1 }}>
          {profile.nameEn}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #413b37", paddingTop: 26, color: "#bbb4ac", fontSize: 24 }}>
          <span>{profile.heroTitle}</span><span>{profile.location}</span>
        </div>
      </div>
    ),
    size,
  )
}