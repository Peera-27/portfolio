import Image from "next/image"
import { ArrowDown, ArrowUpRight, Plus } from "lucide-react"

import { Section } from "./section"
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
  const orderedProjects = [...projects].sort((a, b) => Number(Boolean(b.screenshot)) - Number(Boolean(a.screenshot)))

  return (
    <Section id="projects" className="work-section">
      <div className="work-intro">
        <div className="work-intro-stage">
          <div className="section-heading">
            <h2 id="projects-title" className="section-title">Selected work<span className="red">.</span></h2>
            <a className="text-link" href="#project-gallery">Browse project details <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
          <div className="work-frames" aria-hidden="true">
            {orderedProjects.map(({ id, screenshot }) => screenshot && (
              <div className="work-frame" key={id}>
                <Image src={screenshot} alt="" width={480} height={300} sizes="(max-width: 760px) 43vw, 30vw" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="work-gallery" id="project-gallery">
        {orderedProjects.map((project) => (
          <article key={project.id}>
            <details className="project" name="portfolio-projects">
              <summary aria-label={project.title}>
                {project.screenshot && (
                  <span className="project-cover">
                    <Image src={project.screenshot} alt="" width={1440} height={900} sizes="(max-width: 760px) 92vw, 45vw" />
                  </span>
                )}
                <span className="project-summary">
                  <span>
                    <span className="project-name">{project.title}</span>
                    <span className="project-meta kicker">{[project.kind, project.year, project.status].filter(Boolean).join(" / ")}</span>
                  </span>
                  <span className="project-icon"><Plus size={22} aria-hidden="true" /></span>
                </span>
              </summary>
              <div className="project-content" id={project.id}>
                <p className="project-subtitle">{project.subtitle}</p>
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
