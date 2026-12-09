import type { ReactNode } from "react"
import type { Chapter } from "@/lib/portfolio-world"

export function ScenePanel({ chapter, children }: { chapter: Chapter; children?: ReactNode }) {
  return (
    <div className="world-panel" data-world-panel={chapter}>
      <span className="world-still" aria-hidden="true" />
      {children}
    </div>
  )
}