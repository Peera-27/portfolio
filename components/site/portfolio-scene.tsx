"use client"

import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"

import { createPortfolioWorld, type Chapter, type WorldObject } from "@/lib/portfolio-world"

const scenes = {
  intro: { pitch: 0.16, yaw: -0.31, scale: 1.04, tint: [0.52, 0.24, 0.21] },
  work: { pitch: 0.09, yaw: -0.27, scale: 1.06, tint: [0.54, 0.32, 0.21] },
  about: { pitch: 0.035, yaw: 0.22, scale: 1.24, tint: [0.47, 0.21, 0.18] },
  skills: { pitch: 0.38, yaw: -0.57, scale: 1.15, tint: [0.24, 0.43, 0.40] },
  contact: { pitch: 0.16, yaw: 0.33, scale: 1.10, tint: [0.57, 0.23, 0.17] },
} as const satisfies Record<Chapter, { pitch: number; yaw: number; scale: number; tint: readonly [number, number, number] }>

export function PortfolioScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const toggle = useRef<(() => void) | null>(null)
  const paused = useRef(false)
  const [isPaused, setIsPaused] = useState(false)
  const [contextVersion, setContextVersion] = useState(0)

  useEffect(() => {
    const canvas = canvasRef.current
    const page = canvas?.parentElement
    if (!canvas || !page) return
    const panels = Array.from(page.querySelectorAll<HTMLElement>("[data-world-panel]"))
    const world = createPortfolioWorld(canvas)
    if (!world) return

    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    const image = page.querySelector<HTMLImageElement>(".about-portrait")
    let width = 0, height = 0, frame = 0, last = 0, time = 0
    let layout: { chapter: Chapter; left: number; top: number; width: number; height: number }[] = []
    let targetX = 0, targetY = 0, x = 0, y = 0
    let lost = false
    let tint: [number, number, number] = [...scenes.intro.tint]
    const moving = () => !reduced.matches && !paused.current

    const render = (now: number) => {
      frame = 0
      if (lost || document.hidden) return
      const step = last ? Math.min((now - last) / 1000, 0.045) : 0
      const animate = moving()
      if (animate) time += step
      last = animate ? now : 0
      const ease = 1 - Math.exp(-step * 6)
      x += ((animate ? targetX : 0) - x) * ease
      y += ((animate ? targetY : 0) - y) * ease

      const objects: WorldObject[] = []
      let closest: Chapter = "intro"
      let contactPassed = false
      let minDistance = Infinity
      const scroll = scrollY
      for (const { chapter, left, top, width, height: panelHeight } of layout) {
        const model = scenes[chapter]
        const viewportTop = top - scroll
        const bottom = viewportTop + panelHeight
        const center = viewportTop + panelHeight / 2
        const distance = Math.abs(center - height / 2)
        if (distance < minDistance) {
          closest = chapter
          minDistance = distance
        }
        if (chapter === "contact") contactPassed = bottom < 0
        if (bottom < -70 || viewportTop > height + 70) continue
        const progress = Math.max(-1, Math.min(1, (height / 2 - center) / (height * 0.64)))
        objects.push({
          chapter,
          x: left + width / 2,
          y: center,
          size: Math.min(width, panelHeight) * model.scale,
          pitch: model.pitch + (animate ? y * 0.36 - progress * 0.32 : 0),
          yaw: model.yaw + (animate ? x * 0.56 + progress * 0.63 + Math.sin(time * 0.44) * (chapter === "intro" ? 0.58 : 0.15) : 0),
        })
      }

      const target = scenes[closest].tint
      tint = animate && step > 0
        ? [tint[0] + (target[0] - tint[0]) * ease, tint[1] + (target[1] - tint[1]) * ease, tint[2] + (target[2] - tint[2]) * ease]
        : [...target]
      world.draw(objects, animate ? [x, y] : [0, 0], animate ? scroll / 94 : 0, animate ? time : 0, tint)
      if (!page.dataset.worldReady) page.dataset.worldReady = "true"
      if (animate && !contactPassed) frame = requestAnimationFrame(render)
    }

    const schedule = () => {
      if (!frame && !lost && !document.hidden) frame = requestAnimationFrame(render)
    }
    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      if (rect.width !== width || rect.height !== height) {
        width = rect.width
        height = rect.height
        world.resize(width, height)
      }
      const scroll = scrollY
      layout = panels.map((panel) => {
        const { left, top, width, height } = panel.getBoundingClientRect()
        return { chapter: panel.dataset.worldPanel as Chapter, left, top: top + scroll, width, height }
      })
      schedule()
    }
    const facePointer = (event: PointerEvent) => {
      const panel = (event.target as Element).closest("[data-world-panel]")
      if (event.pointerType === "touch" && (!event.buttons || !panel)) return
      const rect = panel?.getBoundingClientRect()
      targetX = rect ? (event.clientX - rect.left) / rect.width * 2 - 1 : event.clientX / width * 2 - 1
      targetY = rect ? (event.clientY - rect.top) / rect.height * 2 - 1 : event.clientY / height * 2 - 1
    }
    const reset = () => { targetX = 0; targetY = 0 }
    const showPortrait = () => {
      if (!image?.naturalWidth || lost) return
      world.portrait(image)
      page.dataset.worldPortrait = "true"
      schedule()
    }
    const contextLost = (event: Event) => {
      event.preventDefault()
      lost = true
      cancelAnimationFrame(frame)
      frame = 0
      delete page.dataset.worldReady
      delete page.dataset.worldPortrait
    }
    const contextRestored = () => setContextVersion((version) => version + 1)
    const sync = () => {
      last = 0
      schedule()
    }

    toggle.current = () => {
      paused.current = !paused.current
      page.dataset.worldPaused = String(paused.current)
      setIsPaused(paused.current)
      sync()
    }
    const size = new ResizeObserver(resize)
    size.observe(page)
    size.observe(canvas)
    page.addEventListener("pointermove", facePointer, { passive: true })
    page.addEventListener("pointerleave", reset)
    page.addEventListener("pointercancel", reset)
    page.addEventListener("pointerup", reset)
    window.addEventListener("scroll", schedule, { passive: true })
    image?.addEventListener("load", showPortrait)
    canvas.addEventListener("webglcontextlost", contextLost)
    canvas.addEventListener("webglcontextrestored", contextRestored)
    reduced.addEventListener("change", sync)
    document.addEventListener("visibilitychange", sync)
    resize()
    showPortrait()

    return () => {
      toggle.current = null
      delete page.dataset.worldReady
      delete page.dataset.worldPortrait
      cancelAnimationFrame(frame)
      size.disconnect()
      page.removeEventListener("pointermove", facePointer)
      page.removeEventListener("pointerleave", reset)
      page.removeEventListener("pointercancel", reset)
      page.removeEventListener("pointerup", reset)
      window.removeEventListener("scroll", schedule)
      image?.removeEventListener("load", showPortrait)
      canvas.removeEventListener("webglcontextlost", contextLost)
      canvas.removeEventListener("webglcontextrestored", contextRestored)
      reduced.removeEventListener("change", sync)
      document.removeEventListener("visibilitychange", sync)
      world.dispose()
    }
  }, [contextVersion])

  return (
    <>
      <canvas ref={canvasRef} className="portfolio-canvas" aria-hidden="true" />
      <button className="world-toggle" type="button" onClick={() => toggle.current?.()} aria-label={isPaused ? "Play 3D motion" : "Pause 3D motion"} title={isPaused ? "Play 3D motion" : "Pause 3D motion"}>
        {isPaused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
      </button>
    </>
  )
}
