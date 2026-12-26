"use client"

import { useRef } from "react"

const INK = "#231c1b"
const ZOOM = 1.9
const REST = { x: 128, y: 126 }

// Ridges of a loop: arches around a small core. The dashes are the breaks in the ridges.
const ridges = Array.from({ length: 13 }, (_, i) => {
  const rx = 3 + i * 5
  const ry = 8 + i * 6.4
  const d =
    i === 0
      ? "M97 98v-8a3 3 0 0 1 6 0v24"
      : `M${100 - rx * 1.12} 192Q${100 - rx * 0.9} 134 ${100 - rx} 96A${rx} ${ry} 0 0 1 ${100 + rx} 96Q${100 + rx * 1.04} 138 ${100 + rx * 0.86} 192`
  return { d, dash: `${38 + ((i * 23) % 41)} 3.5 ${17 + ((i * 13) % 29)} 3`, offset: (i * 31) % 67 }
})

const Ridges = ({ width }: { width: number }) => (
  <g fill="none" stroke={INK} strokeWidth={width} strokeLinecap="round">
    {ridges.map(({ d, dash, offset }) => (
      <path key={d} d={d} strokeDasharray={dash} strokeDashoffset={offset} />
    ))}
  </g>
)

/** A fingerprint on file, with a magnifying glass that follows the pointer over it. */
export default function Fingerprint() {
  const glass = useRef<SVGGElement>(null)
  const inside = useRef<SVGGElement>(null)

  const place = ({ x, y }: typeof REST) => {
    glass.current?.setAttribute("transform", `translate(${x} ${y})`)
    // The point under the middle of the glass stays where it is, everything around it grows
    inside.current?.setAttribute("transform", `scale(${ZOOM}) translate(${-x} ${-y})`)
  }

  return (
    <svg
      viewBox="0 0 200 200"
      role="img"
      aria-label="A fingerprint under a magnifying glass"
      className="block w-full cursor-none bg-[#dccfae]"
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return
        const box = event.currentTarget.getBoundingClientRect()
        place({ x: ((event.clientX - box.left) / box.width) * 200, y: ((event.clientY - box.top) / box.height) * 200 })
      }}
      onPointerLeave={() => place(REST)}
    >
      <defs>
        <clipPath id="fingertip">
          <path d="M100 14c40 0 62 34 62 80 0 52-24 92-62 92s-62-40-62-92c0-46 22-80 62-80Z" />
        </clipPath>
        <clipPath id="lens">
          <circle r="40" />
        </clipPath>
      </defs>
      <g stroke={INK} strokeOpacity="0.16">
        <path d="M0 25h200M0 50h200M0 75h200M0 100h200M0 125h200M0 150h200M0 175h200M25 0v200M50 0v200M75 0v200M100 0v200M125 0v200M150 0v200M175 0v200" />
      </g>
      <g clipPath="url(#fingertip)">
        <Ridges width={2.9} />
      </g>
      <g ref={glass} transform={`translate(${REST.x} ${REST.y})`}>
        <path d="M31 31l34 36" stroke="#4a2413" strokeWidth="11" strokeLinecap="round" />
        <circle r="40" fill="#f6edd3" />
        <g clipPath="url(#lens)">
          <g ref={inside} transform={`scale(${ZOOM}) translate(${-REST.x} ${-REST.y})`}>
            <g clipPath="url(#fingertip)">
              <Ridges width={2.6} />
            </g>
          </g>
          <circle r="40" fill="#f5c65d" fillOpacity="0.16" />
        </g>
        <circle r="40" fill="none" stroke="#8a6420" strokeWidth="6" />
        <path d="M-27-14a31 31 0 0 1 18-15" fill="none" stroke="#fff" strokeOpacity="0.75" strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  )
}
