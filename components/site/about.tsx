import Image from "next/image"

import { Section } from "./section"
import { ScenePanel } from "./scene-panel"
import { about, media, profile } from "@/lib/site"

export function About() {
  return (
    <Section id="about" className="about-section">
      <div>
        <div className="section-heading">
          <p className="kicker">About me</p>
          <h2 id="about-title" className="section-title">From schema<br /> to the last pixel<span className="red">.</span></h2>
        </div>
        <div className="about-copy">
          <p className="about-intro">I’m {profile.nameEn}. You can call me {profile.nickname}.</p>
          {about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <dl className="about-facts">
            <div><dt className="kicker">Education</dt><dd>{profile.education}</dd></div>
            <div><dt className="kicker">Based in</dt><dd>{profile.location}</dd></div>
          </dl>
        </div>
      </div>
      <ScenePanel chapter="about">
        <Image className="about-portrait" src={media.profile} alt={profile.nameEn} width={720} height={906} sizes="(max-width: 700px) 70vw, 32vw" />
      </ScenePanel>
    </Section>
  )
}
