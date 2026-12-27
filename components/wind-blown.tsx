"use client"

import { useEffect, useRef } from "react"
import { animateWhileVisible } from "@/lib/fluid"
import { prefersReducedMotion } from "@/lib/motion"
import { gust } from "@/lib/wind"

/** Cloth held at one end: hangs when it is still, streams out to the right when the wind picks up. */
function ribbon(x: number, y: number, length: number, wide: number, narrow: number, wind: number, t: number, hang = 1.25) {
  const steps = 9
  const above: string[] = []
  const below: string[] = []
  for (let i = 0; i <= steps; i++) {
    const s = i / steps
    const width = wide + (narrow - wide) * s
    const angle = hang * (1 - wind) + 0.06 + Math.sin(t * (5 + wind * 4) - s * 5.5) * (0.12 + wind * 0.34) * s
    const nx = -Math.sin(angle) * width
    const ny = Math.cos(angle) * width
    above.push(`${(x - nx / 2).toFixed(1)} ${(y - ny / 2).toFixed(1)}`)
    below.unshift(`${(x + nx / 2).toFixed(1)} ${(y + ny / 2).toFixed(1)}`)
    x += (Math.cos(angle) * length) / steps
    y += (Math.sin(angle) * length) / steps
  }
  return `M${above.join("L")}L${below.join("L")}Z`
}

/** The hem of the cape, lifted from the back by the wind. */
function cape(wind: number, t: number) {
  const flap = (phase: number, size: number) => Math.sin(t * (3.4 + wind * 2.6) - phase) * size * (0.3 + wind)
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
    const [scarf] = find<SVGPathElement>("scarf")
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
      cloak.setAttribute("d", cape(wind, t))
      fold.setAttribute("d", cape(wind * 0.8, t - 0.25))
      scarf.setAttribute("d", ribbon(108, 88, 74, 11, 15, wind, t))
    }
    dress(0.45, 0)
    if (prefersReducedMotion()) return

    return animateWhileVisible(stage, (dt, t) => {
      const wind = gust(t)
      dress(0.15 + wind * 0.8, t)

      puffs.forEach((puff, i) => {
        const age = (t / 4.5 + i / PUFFS) % 1
        puff.setAttribute("cx", (148 + age * (22 + wind * 60) + Math.sin(age * 7 + i) * 4).toFixed(1))
        puff.setAttribute("cy", (60 - age * (74 - wind * 26)).toFixed(1))
        puff.setAttribute("r", (3 + age * 15).toFixed(1))
        puff.setAttribute("opacity", (Math.sin(Math.min(1, age * 5) * 1.57) * (1 - age) * 0.5).toFixed(2))
      })

      const scale = stage.clientWidth / 1600
      things.forEach((thing, i) => {
        const resting = thing.y >= GROUND && wind < 0.55
        thing.vx += ((resting ? 0 : 40 + wind * (thing.heavy ? 330 : 430)) - thing.vx) * dt * (resting ? 5 : 1.5)
        const float = Math.sin(t * 2.3 + i * 1.9) * 130 + Math.sin(t * 0.9 + i) * 60
        thing.vy += (75 - wind * 190 + float - thing.vy * 1.3) * dt
        if (thing.y >= GROUND && thing.vy > 0) thing.vy = wind > 0.6 ? -90 - (i % 5) * 22 : 0
        thing.x += thing.vx * dt
        thing.y = Math.min(GROUND, thing.y + thing.vy * dt)
        if (thing.y < 380) thing.vy += 160 * dt
        if (thing.x > 1660) {
          thing.x = -50
          thing.y = 520 + ((i * 131 + t * 40) % 340)
        }
        thing.turn += (thing.vx * 0.9 + (i % 2 ? 40 : -20)) * dt
        const flutter = resting ? 0.35 : 0.35 + 0.65 * Math.abs(Math.sin(t * 2.6 + i))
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
        <path d="M66 88c14 10 32 10 48 0l4 14c-18 10-40 10-56 0Z" fill="#7a1f1b" />
        <path data-wind="scarf" fill="#8f2620" />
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

/** A flag over Parliament. */
export function Flag() {
  const cloth = useRef<SVGPathElement>(null)
  useEffect(() => {
    const path = cloth.current
    if (!path) return
    const draw = (t: number, wind: number) => path.setAttribute("d", ribbon(6, 16, 46, 20, 20, wind, t, 0.9))
    draw(0, 0.7)
    if (prefersReducedMotion()) return
    return animateWhileVisible(path.ownerSVGElement!, (_, t) => draw(t, 0.45 + gust(t) * 0.55))
  }, [])
  return (
    <svg viewBox="0 0 70 80" aria-hidden="true" className="absolute left-[53.5%] top-[56.6%] w-[4.375%] will-change-transform">
      <path d="M3 0h4v80H3Z" fill="#16302f" />
      <path ref={cloth} fill="#7a2f29" />
    </svg>
  )
}
