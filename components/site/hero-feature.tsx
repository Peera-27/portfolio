"use client"

import { useState, type PointerEvent } from "react"
import Image from "next/image"
import { ArrowUpRight, Shuffle } from "lucide-react"

type FeaturedProject = {
  id: string
  title: string
  screenshot: string
  demo: string
}

function movePreview(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse") return

  const feature = event.currentTarget
  const bounds = feature.getBoundingClientRect()
  const x = (event.clientX - bounds.left) / bounds.width - 0.5
  const y = (event.clientY - bounds.top) / bounds.height - 0.5

  feature.style.setProperty("--preview-x", `${x * 14}deg`)
  feature.style.setProperty("--preview-y", `${y * -14}deg`)
  feature.style.setProperty("--glow-x", `${(x + 0.5) * 100}%`)
  feature.style.setProperty("--glow-y", `${(y + 0.5) * 100}%`)
}

function resetPreview(event: PointerEvent<HTMLDivElement>) {
  event.currentTarget.style.removeProperty("--preview-x")
  event.currentTarget.style.removeProperty("--preview-y")
  event.currentTarget.style.removeProperty("--glow-x")
  event.currentTarget.style.removeProperty("--glow-y")
}

export function HeroFeature({ projects }: { projects: FeaturedProject[] }) {
  const [turn, setTurn] = useState(0)
  const index = turn % projects.length
  const project = projects[index]

  return (
    <div className="hero-feature" data-visual data-project={project.id} onPointerMove={movePreview} onPointerLeave={resetPreview}>
      <div className="hero-feature-tools">
        <p className="kicker hero-feature-label">Featured work <span>{index + 1}/{projects.length}</span></p>
        {projects.length > 1 && (
          <button className="hero-next" type="button" onClick={() => setTurn((current) => current + 1)} aria-label="Show next featured project">
            <Shuffle size={16} aria-hidden="true" /> Next
          </button>
        )}
      </div>
      {turn > 0 && (
        <span className="hero-sparks" key={turn} aria-hidden="true">
          <i /><i /><i /><i /><i /><i />
        </span>
      )}

      <a className="hero-preview" href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} demo`}>
        <div className="hero-preview-screen" key={project.id} data-swap={turn > 0 ? "" : undefined}>
          <Image
            src={project.screenshot}
            alt=""
            width={1440}
            height={900}
            sizes="(max-width: 760px) 85vw, 49vw"
            loading="eager"
            fetchPriority={turn === 0 ? "high" : undefined}
          />
        </div>
        <span>{project.title}<ArrowUpRight size={19} aria-hidden="true" /></span>
      </a>
      <span className="sr-only" role="status">{project.title}, project {index + 1} of {projects.length}</span>
    </div>
  )
}
