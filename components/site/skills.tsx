import { Section } from "./section"
import { ScenePanel } from "./scene-panel"
import { skillGroups } from "@/lib/site"

export function Skills() {
  return (
    <Section id="skills" className="skills-section">
      <div className="skills-copy">
        <div className="section-heading">
          <p className="kicker">Skills</p>
          <h2 id="skills-title" className="section-title">What I work with<span className="red">.</span></h2>
        </div>
        <dl className="skill-list">
          {skillGroups.map(({ title, items }) => (
            <div key={title}>
              <dt className="kicker">{title}</dt>
              <dd><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></dd>
            </div>
          ))}
        </dl>
      </div>
      <ScenePanel chapter="skills" />
    </Section>
  )
}
