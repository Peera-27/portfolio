import { profile } from "@/lib/site"

const emailAddress = /^[^\s@<>,]+@[^\s@<>,]+\.[^\s@<>,]+$/

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return new Response(null, { status: 415 })
  }

  const values = await request.json().catch(() => null)
  if (typeof values?.name !== "string" || typeof values?.email !== "string" || typeof values?.message !== "string") {
    return new Response(null, { status: 400 })
  }

  const name = values.name.trim()
  const email = values.email.trim()
  const message = values.message.trim()
  if (name.length > 100 || email.length > 254 || (email && !emailAddress.test(email)) || !message || message.length > 5000) {
    return new Response(null, { status: 400 })
  }

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.CONTACT_FROM_EMAIL
  if (!apiKey || !from || !profile.email) {
    return new Response(null, { status: 503 })
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [profile.email],
      reply_to: email || undefined,
      subject: "Portfolio enquiry",
      text: `${message}\n\nName: ${name || "Not provided"}\nEmail: ${email || "Not provided"}`,
    }),
    signal: AbortSignal.timeout(10000),
  }).catch(() => null)

  return new Response(null, { status: response?.ok ? 204 : 502 })
}
