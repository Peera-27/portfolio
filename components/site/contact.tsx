"use client"

import { ArrowUpRight } from "lucide-react"
import { useState } from "react"
import { Section } from "./section"
import { ScenePanel } from "./scene-panel"
import { profile, socials } from "@/lib/site"

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name", maxLength: 100 },
  { name: "email", label: "Email", type: "email", autoComplete: "email", maxLength: 254 },
] as const

function MailForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle")

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === "sending") return

    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form))
    setStatus("sending")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      })
      if (!response.ok) {
        setStatus("failed")
        return
      }

      form.reset()
      setStatus("sent")
    } catch {
      setStatus("failed")
    }
  }

  return (
    <form className="mail-form" onSubmit={submit} aria-describedby="mail-note">
      <div className="mail-fields">
        {fields.map(({ name, label, ...input }) => (
          <label key={name}>{label}<input name={name} readOnly={status === "sending"} {...input} /></label>
        ))}
      </div>
      <label>Message<textarea name="message" rows={4} maxLength={5000} readOnly={status === "sending"} required /></label>
      <div className="mail-action">
        <button className="button" type="submit" disabled={status === "sending"}>Send <ArrowUpRight size={18} aria-hidden="true" /></button>
        <p id="mail-note" role="status">
          {status === "sending" && "Sending…"}
          {status === "sent" && "Message sent."}
          {status === "failed" && "Couldn’t send your message. Try again or use the email link below."}
        </p>
      </div>
    </form>
  )
}

export function Contact() {
  const contactLinks = profile.email
    ? [{ label: "Email", handle: profile.email, href: `mailto:${profile.email}` }, ...socials]
    : socials

  return (
    <Section id="contact" className="contact-section">
      <div className="contact-intro">
        <div className="section-heading">
          <p className="kicker">Contact</p>
          <h2 id="contact-title" className="section-title">Let’s work<br /> together<span className="red">.</span></h2>
          <p>I’m open to internships and freelance work.</p>
        </div>
        <ScenePanel chapter="contact" />
      </div>
      <div className="contact-content">
        {profile.email && <MailForm />}
        <ul className="social-links" aria-label="Contact links">
          {contactLinks.map(({ label, handle, href }) => (
            <li key={label}>
              <a href={href} target={label === "Email" ? undefined : "_blank"} rel={label === "Email" ? undefined : "noopener noreferrer"}>
                <span>{label}</span><span>{handle}</span><ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
