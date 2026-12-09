import { ArrowUpRight, Plus } from "lucide-react"

import { Section } from "./section"
import { ScenePanel } from "./scene-panel"
import { projects } from "@/lib/site"

type Project = (typeof projects)[number]

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="project-links">
      {project.demo && (
        <a href={project.demo} target="_blank" rel="noopener noreferrer" className="button" aria-label={`Open ${project.title} demo`}>
          Open demo <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      )}
      {project.href && (
        <a href={project.href} target="_blank" rel="noopener noreferrer" className="text-link" aria-label={`${project.title} source code`}>
          Source code <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      )}
    </div>
  )
}

function ProjectTechnicalDetails({ project }: { project: Project }) {
  return (
    <>
      {project.highlights && (
        <ul className="project-highlights">
          {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul>
      )}
      {project.stack && (
        <ul className="stack" aria-label="Technologies">
          {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      )}
    </>
  )
}

export function Projects() {
  const featured = projects.find(({ id }) => id === "chef-kub")
  const remaining = projects.filter((project) => project !== featured)

  return (
    <Section id="projects" className="work-section">
      <div className="section-heading">
        <p className="kicker">Portfolio / Work</p>
        <h2 id="projects-title" className="section-title">Selected work<span className="red">.</span></h2>
      </div>

      {featured && (
        <article className="featured-project">
          <ScenePanel chapter="work" />
          <div className="featured-copy">
            <p className="kicker">{featured.kind} / {featured.year}</p>
            <h3>{featured.title}</h3>
            <p className="project-subtitle">{featured.subtitle}</p>
            <p>{featured.description}</p>
            <ProjectLinks project={featured} />
            <details className="featured-details">
              <summary>Technical details <Plus size={17} aria-hidden="true" /></summary>
              <ProjectTechnicalDetails project={featured} />
            </details>
          </div>
        </article>
      )}

      <div className="work-index">
        {remaining.map((project, index) => (
          <article key={project.id}>
            <details className="project">
              <summary>
                <span className="project-number kicker" aria-hidden="true">{String(index + (featured ? 2 : 1)).padStart(2, "0")}</span>
                <span className="project-summary">
                  <span className="project-name">{project.title}</span>
                  <span className="project-subtitle">{project.subtitle}</span>
                </span>
                <span className="project-meta kicker">{[project.kind, project.year, project.status].filter(Boolean).join(" / ")}</span>
                <span className="project-icon"><Plus size={22} aria-hidden="true" /></span>
              </summary>
              <div className="project-content">
                <p>{project.description}</p>
                <ProjectTechnicalDetails project={project} />
                {(project.demo || project.href) && <ProjectLinks project={project} />}
              </div>
            </details>
          </article>
        ))}
      </div>
    </Section>
  )
}
