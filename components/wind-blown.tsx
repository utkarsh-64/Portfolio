"use client"

import { useEffect, useRef } from "react"
import { animateWhileVisible } from "@/lib/fluid"
import { prefersReducedMotion } from "@/lib/motion"
import { carried, gust } from "@/lib/wind"

/**
 * One hanging end of the scarf. It drops from the knot and the wind lifts it more and more towards the
 * tip. Returns the cloth, its shaded edge, and the stripes and fringe at the end.
 */
function tail(x: number, y: number, length: number, wind: number, phase: number) {
  const steps = 12
  const left: string[] = []
  const middle: string[] = []
  const right: string[] = []
  const across: string[] = []
  const at = (px: number, py: number) => `${px.toFixed(1)} ${py.toFixed(1)}`
  for (let i = 0; i <= steps; i++) {
    const s = i / steps
    const width = 8 + 7 * Math.min(1, s * 1.6)
    const angle = 1.5 - wind * 1.05 * s ** 0.8 + Math.sin(phase - s * 3.6) * (0.06 + wind * 0.2) * s
    const nx = -Math.sin(angle) * width * 0.5
    const ny = Math.cos(angle) * width * 0.5
    left.push(at(x + nx, y + ny))
    middle.push(at(x + nx * 0.25, y + ny * 0.25))
    right.push(at(x - nx, y - ny))
    if (i === steps - 1 || i === steps - 2) across.push(`M${at(x + nx, y + ny)}L${at(x - nx, y - ny)}`)
    if (i === steps) {
      for (const k of [-0.85, -0.45, 0, 0.45, 0.85]) {
        across.push(`M${at(x + nx * k, y + ny * k)}l${at(Math.cos(angle + k * 0.15) * 6, Math.sin(angle + k * 0.15) * 6)}`)
      }
    }
    x += (Math.cos(angle) * length) / steps
    y += (Math.sin(angle) * length) / steps
  }
  return [`M${left.join("L")}L${right.reverse().join("L")}Z`, `M${left.join("L")}L${middle.reverse().join("L")}Z`, across.join("")]
}

/** The hem of the cape, lifted from the back by the wind. */
function cape(wind: number, phase: number) {
  const flap = (delay: number, size: number) => Math.sin(phase - delay) * size * (0.3 + wind)
  const lift = wind * 26
  const hem = [
    [42 + flap(0, 3), 214 - lift * 0.2],
    [70 + flap(0.8, 4) + lift * 0.2, 222 + flap(1, 3) - lift * 0.3],
    [104 + flap(1.6, 5) + lift * 0.7, 220 + flap(2, 5) - lift * 0.6],
    [142 + flap(2.4, 6) + lift * 1.3, 206 + flap(3, 8) - lift * 1.1],
  ].map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`)
  return `M66 88C50 104 44 160 ${hem[0]}Q${hem[1]} ${hem[2]}T${hem[3]}C142 160 134 108 112 88Z`
}

const PUFFS = 5
const LEAVES = 13
const GROUND = 878
const colors = ["#8a6426", "#a97a2c", "#6d3b1e", "#7d6a34"]

/** Everything the wind takes hold of in the street: leaves, a newspaper, a cape, a scarf and pipe smoke. */
export default function WindBlown() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const stage = root.current
    if (!stage) return
    const find = <T extends Element>(name: string) => [...stage.querySelectorAll<T>(`[data-wind="${name}"]`)]
    const [cloak, fold] = [...find<SVGPathElement>("cape"), ...find<SVGPathElement>("fold")]
    const scarf = find<SVGPathElement>("scarf")
    const puffs = find<SVGCircleElement>("puff")
    const things = find<HTMLElement>("loose").map((element, i) => ({
      element,
      heavy: i >= LEAVES,
      x: (i * 547) % 1600,
      y: 560 + ((i * 197) % 300),
      vx: 60,
      vy: 0,
      turn: i * 50,
    }))

    const dress = (wind: number, t: number) => {
      // The flapping quickens with the wind. Adding up its travel keeps that steady however long the page is open.
      const phase = t * 1.3 + carried(t) * 2
      cloak.setAttribute("d", cape(wind, phase))
      fold.setAttribute("d", cape(wind * 0.8, phase - 0.6))
      const ends = [...tail(104, 102, 50, wind * 0.75, phase - 1.1), ...tail(109, 101, 66, wind, phase)]
      ends.forEach((d, i) => scarf[i].setAttribute("d", d))
    }
    dress(0.45, 0)
    if (prefersReducedMotion()) return

    return animateWhileVisible(stage, (dt, t) => {
      const wind = gust(t)
      dress(0.15 + wind * 0.8, t)

      puffs.forEach((puff, i) => {
        const age = (t / 8 + i / PUFFS) % 1
        puff.setAttribute("cx", (148 + age * (22 + wind * 60) + Math.sin(age * 7 + i) * 4).toFixed(1))
        puff.setAttribute("cy", (60 - age * (74 - wind * 26)).toFixed(1))
        puff.setAttribute("r", (3 + age * 15).toFixed(1))
        puff.setAttribute("opacity", (Math.sin(Math.min(1, age * 5) * 1.57) * (1 - age) * 0.5).toFixed(2))
      })

      const scale = stage.clientWidth / 1600
      things.forEach((thing, i) => {
        const resting = thing.y >= GROUND && wind < 0.55
        thing.vx += ((resting ? 0 : 18 + wind * (thing.heavy ? 125 : 165)) - thing.vx) * dt * (resting ? 3 : 1)
        const float = Math.sin(t * 1.1 + i * 1.9) * 48 + Math.sin(t * 0.45 + i) * 24
        thing.vy += (32 - wind * 80 + float - thing.vy * 1.3) * dt
        if (thing.y >= GROUND && thing.vy > 0) thing.vy = wind > 0.6 ? -40 - (i % 5) * 10 : 0
        thing.x += thing.vx * dt
        thing.y = Math.min(GROUND, thing.y + thing.vy * dt)
        if (thing.y < 380) thing.vy += 70 * dt
        if (thing.x > 1660) {
          thing.x = -50
          thing.y = 520 + ((i * 131 + t * 40) % 340)
        }
        thing.turn += (thing.vx * 0.8 + (i % 2 ? 16 : -8)) * dt
        const flutter = resting ? 0.35 : 0.35 + 0.65 * Math.abs(Math.sin(t * 1.1 + i))
        thing.element.style.transform = `translate(${(thing.x * scale).toFixed(1)}px, ${(thing.y * scale).toFixed(1)}px) rotate(${thing.turn.toFixed(0)}deg) scaleY(${flutter.toFixed(2)})`
      })
    })
  }, [])

  return (
    <div ref={root} aria-hidden="true" className="absolute inset-0">
      {/* Cape, scarf and smoke, in the gentleman's own coordinates */}
      <svg viewBox="0 -40 260 290" className="absolute left-[67.8125%] top-[47.5556%] w-[16.25%] overflow-hidden will-change-transform">
        <defs>
          <linearGradient id="cape-light">
            <stop offset="0.3" stopColor="#0a1417" />
            <stop offset="0.75" stopColor="#1d2a2a" />
            <stop offset="1" stopColor="#a47a35" />
          </linearGradient>
          <radialGradient id="puff">
            <stop stopColor="#dfe5d3" />
            <stop offset="1" stopColor="#dfe5d3" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path data-wind="fold" fill="#c59a47" fillOpacity="0.75" transform="translate(3 1)" />
        <path data-wind="cape" fill="url(#cape-light)" />
        {/* Scarf: two ends, then the wraps around the neck, then the knot under the chin */}
        {["#6f1b17", "#982a23"].map((cloth) => (
          <g key={cloth}>
            <path data-wind="scarf" fill={cloth} />
            <path data-wind="scarf" fill="#2a0706" fillOpacity="0.4" />
            <path data-wind="scarf" fill="none" stroke="#c9a05a" strokeOpacity="0.75" strokeWidth="1.6" />
          </g>
        ))}
        <path d="M59 80C57 92 62 102 76 107c14 4 30 2 38-6l1-13C98 96 76 93 59 80Z" fill="#7a1f1b" />
        <path d="M62 70C60 76 59 81 60 85c13 11 36 14 54 6 2-5 1-10-1-15C98 82 76 79 62 70Z" fill="#982a23" />
        <path d="M60 85c13 11 36 14 54 6M70 80c10 6 20 9 32 9M67 97c9 5 19 7 30 6" fill="none" stroke="#3f0d0b" strokeOpacity="0.6" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M99 91c6-4 14-4 17 0 3 6 1 13-5 16-7 1-12-3-14-8-1-3 0-6 2-8Z" fill="#a83229" />
        <path d="M102 94c1 4 3 8 7 11M108 92c1 3 2 6 5 9" fill="none" stroke="#3f0d0b" strokeOpacity="0.6" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M113 76c2 4 3 10 2 14 2 5 1 11-3 15" fill="none" stroke="#e0a65a" strokeOpacity="0.7" strokeWidth="1.5" strokeLinecap="round" />
        {Array.from({ length: PUFFS }, (_, i) => (
          <circle key={i} data-wind="puff" cx="148" cy="60" r="4" opacity="0" fill="url(#puff)" />
        ))}
      </svg>
      {Array.from({ length: LEAVES + 1 }, (_, i) => (
        <div key={i} data-wind="loose" className="wind-loose absolute left-0 top-0 will-change-transform">
          {i < LEAVES ? (
            <svg viewBox="0 0 30 20" className="block" style={{ width: `${0.75 + (i % 4) * 0.22}vw`, minWidth: 11 }}>
              <path d="M1 11C6 2 18 0 28 9 20 19 8 20 1 11Z" fill={colors[i % colors.length]} />
              <path d="M1 11C9 9 19 8 28 9 20 19 8 20 1 11Z" fill="#000" fillOpacity="0.28" />
            </svg>
          ) : (
            <svg viewBox="0 0 60 44" className="block" style={{ width: "3.4vw", minWidth: 34 }}>
              <path d="M2 6c18-6 36 4 56-3l-3 34c-18 6-34-4-50 3Z" fill="#d9cda9" />
              <path d="M30 5c10 2 18 1 28-2l-3 34c-9 3-17 2-25 0Z" fill="#000" fillOpacity="0.18" />
              <path d="M8 13c14-3 30 3 44-1M8 20c8-2 14-1 20 0M8 26c8-2 14-1 20 0M35 20c6 1 12 1 17-1M35 26c6 1 11 1 16-1" fill="none" stroke="#3b3322" strokeWidth="1.8" />
            </svg>
          )}
        </div>
      ))}
    </div>
  )
}
