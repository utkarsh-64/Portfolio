"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { Clue } from "@/components/clues"

/* Every layer shares one 1600×900 stage anchored to the bottom, so they line up at any size. */
const VIEW = { viewBox: "0 0 1600 900", className: "absolute inset-0 h-full w-full" }

/** Below this width the stage is framed on the lamp instead of its centre. */
const WIDE = 1024
const FOCUS = 0.744
const LAMP = { x: 1290 / 1600, y: 395 / 900 }

/** Where the lamp sits in a hero of the given size (0–1, origin bottom left), so the fog can be lit from it. */
export function lampPosition(width: number, height: number) {
  const stage = Math.max(width, (height * 16) / 9)
  const left = width / 2 - stage * (width < WIDE ? FOCUS : 0.5)
  return { x: (left + LAMP.x * stage) / width, y: (((stage * 9) / 16) * (1 - LAMP.y)) / height }
}

/** Covers its parent like a background image, keeping the bottom edge and the focus point in view. */
export function Stage({ children }: { children: React.ReactNode }) {
  return (
    <div className="pointer-events-none absolute inset-0">
      <div
        className="absolute bottom-0 left-1/2 aspect-video -translate-x-[74.4%] lg:-translate-x-1/2"
        style={{ width: "max(100vw, calc(max(100svh, 600px) * 16 / 9))" }}
      >
        {children}
      </div>
    </div>
  )
}

export function Sky() {
  return (
    <svg {...VIEW} aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c1b20" />
          <stop offset="0.55" stopColor="#24474a" />
          <stop offset="0.85" stopColor="#6f8b7c" />
          <stop offset="1" stopColor="#93a58c" />
        </linearGradient>
        <radialGradient id="halo">
          <stop offset="0" stopColor="#f3ecce" stopOpacity="0.55" />
          <stop offset="0.35" stopColor="#d6dfbd" stopOpacity="0.18" />
          <stop offset="1" stopColor="#d6dfbd" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#sky)" />
      <circle cx="1130" cy="165" r="300" fill="url(#halo)" />
      <circle cx="1130" cy="165" r="78" fill="#f1ead0" />
      <g fill="#e4ddc0">
        <circle cx="1106" cy="142" r="14" />
        <circle cx="1148" cy="184" r="22" />
        <circle cx="1160" cy="132" r="7" />
        <path d="M1082 176c14 4 22 18 18 34a78 78 0 0 1-28-22Z" />
      </g>
    </svg>
  )
}

/** Parliament and St Paul's. The clock shows the actual time in London. */
export function Skyline() {
  const [time, setTime] = useState<{ h: number; m: number } | null>(null)

  useEffect(() => {
    const update = () => {
      const [h, m] = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", hour: "2-digit", minute: "2-digit" })
        .format(new Date())
        .split(":")
        .map(Number)
      setTime({ h, m })
    }
    update()
    const id = setInterval(update, 10_000)
    return () => clearInterval(id)
  }, [])

  const spires = [700, 742, 784, 826, 868]

  return (
    <svg {...VIEW} aria-hidden="true">
      <g fill="#2f5250">
        {/* St Paul's */}
        <path d="M250 900V640h40v-60h30v-40c0-50 36-84 80-90v-34h12v34c44 6 80 40 80 90v40h30v60h40v260Z" />
        <path d="M399 380h14v40h-14ZM392 390h28v7h-28Z" />
        <path d="M222 900V600l16-34 16 34v300ZM558 900V600l16-34 16 34v300Z" />
        {/* Parliament */}
        <path d="M680 900V650h230v250Z" />
        {spires.map((x) => (
          <path key={x} d={`M${x - 10} 660v-34l10-34 10 34v34Z`} />
        ))}
        <path d="M560 900V690h140v210Z" />
        {/* Clock tower */}
        <path d="M926 900V392h88v508Z" />
        <path d="M918 392v-16h104v16ZM918 300h104v84H918Z" />
        <path d="M922 300 938 262h64l16 38ZM942 262v-26h56v26ZM938 236l32-84 32 84ZM967 160v-40h6v40Z" />
      </g>
      <g fill="#3d6560">
        {[938, 954, 970, 986].map((x) => (
          <path key={x} d={`M${x} 410h6v460h-6Z`} />
        ))}
        <path d="M400 416c-44 6-80 40-80 90v40h22c0-60 16-106 58-130Z" />
      </g>
      <circle cx="970" cy="342" r="35" fill="#f7dd94" stroke="#1f3a39" strokeWidth="4" />
      <g stroke="#1f3a39" strokeWidth="2.5">
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d="M970 312v6" transform={`rotate(${i * 30} 970 342)`} />
        ))}
      </g>
      {time && (
        <g stroke="#16292a" strokeLinecap="round">
          <path d="M970 342v-16" strokeWidth="5" transform={`rotate(${(time.h % 12) * 30 + time.m / 2} 970 342)`} />
          <path d="M970 342v-26" strokeWidth="3" transform={`rotate(${time.m * 6} 970 342)`} />
        </g>
      )}
    </svg>
  )
}

/* x, width, roof height, gable? */
const houses: [number, number, number, boolean][] = [
  [-20, 170, 560, true],
  [150, 150, 620, false],
  [300, 180, 585, true],
  [480, 140, 650, false],
  [620, 170, 625, true],
  [790, 150, 665, false],
  [940, 170, 615, true],
  [1110, 200, 520, false],
  [1310, 150, 600, true],
  [1460, 170, 545, false],
]

/** Baker Street rooftops, with somebody still up at 221B. */
export function Rooftops() {
  return (
    <svg {...VIEW} aria-hidden="true">
      {houses.map(([x, w, y, gable], i) => (
        <g key={x} fill={i % 2 ? "#142a2d" : "#193337"}>
          <path d={gable ? `M${x} 900V${y}l${w / 2}-62 ${w / 2} 62V900Z` : `M${x} 900V${y}h${w}V900Z`} />
          <path d={gable ? "" : `M${x - 6} ${y - 12}h${w + 12}v14h-${w + 12}Z`} />
          <path d={`M${x + w * 0.68} ${y + 10}v-86h34v86Z`} />
          {[0, 12, 24].map((d) => (
            <path key={d} d={`M${x + w * 0.68 + d} ${y - 76}v-18h9v18Z`} />
          ))}
          {i !== 8 &&
            [0.18, 0.56].flatMap((fx, col) =>
              [36, 116, 196].map((dy, row) => (
                <path
                  key={`${fx}-${dy}`}
                  d={`M${x + w * fx} ${y + dy}h30v46h-30Z`}
                  fill={(i * 5 + col * 3 + row * 7) % 6 === 0 ? "#e9b34b" : "#0d1e21"}
                />
              )),
            )}
        </g>
      ))}
    </svg>
  )
}

/** The window of 221B, as an HTML button on the stage so it can be found by mouse, touch or keyboard. */
export function BakerStreetWindow() {
  return (
      <Clue id="window" className="pointer-events-auto absolute block" style={{ left: "82.2%", top: "72.5%", width: "5%" }}>
        <svg viewBox="0 0 90 120" aria-hidden="true" className="flicker w-full">
          <rect width="90" height="120" fill="#0a1719" />
          <rect x="5" y="5" width="80" height="110" fill="#f5c65d" />
          <rect x="5" y="5" width="80" height="110" fill="url(#halo)" />
          {/* Deerstalker, profile and pipe */}
          <path
            fill="#1a1410"
            d="M20 115c0-18 8-26 18-30 2-4 2-8 1-11-8-5-11-13-10-22l-6-1c1-5 5-8 10-10 3-11 12-17 22-16 11 1 18 9 19 19l9 5c-2 3-6 4-10 3l1 6 5 8-5 2v6c0 5-4 6-10 6l1 6c10 3 17 12 18 29Z"
          />
          <path d="M68 73h9c1 6 3 9 7 9V70h-6v5Z" fill="#1a1410" />
          <path d="M45 5v110M5 58h80" stroke="#0a1719" strokeWidth="4" />
        </svg>
      </Clue>
  )
}

/** Gas lamp, railings and a gentleman who has been standing there for some time. */
export function Street() {
  return (
    <svg {...VIEW} aria-hidden="true">
      <defs>
        <radialGradient id="lamp">
          <stop offset="0" stopColor="#ffe9ad" stopOpacity="0.95" />
          <stop offset="0.12" stopColor="#f5c65d" stopOpacity="0.55" />
          <stop offset="0.5" stopColor="#f5c65d" stopOpacity="0.13" />
          <stop offset="1" stopColor="#f5c65d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c1618" stopOpacity="0" />
          <stop offset="1" stopColor="#0c1618" />
        </linearGradient>
      </defs>
      <g className="flicker">
        <circle cx="1290" cy="395" r="330" fill="url(#lamp)" />
      </g>
      <ellipse cx="1290" cy="872" rx="330" ry="34" fill="#f5c65d" opacity="0.16" />

      {/* Lamp */}
      <g fill="#091113">
        <path d="M1283 440h14v440h-14ZM1274 640h32v14h-32ZM1268 850h44l10 50h-64ZM1278 470h24v10h-24ZM1240 486h100v7h-100Z" />
        <circle cx="1240" cy="489" r="8" />
        <circle cx="1340" cy="489" r="8" />
        <path d="M1258 352h64l-10 88h-44Z" fill="#ffe7a3" className="flicker" />
        <path d="M1250 352l40-34 40 34ZM1284 318v-16h12v16Z" />
        <path d="M1258 352h5l8 88h-5ZM1322 352h-5l-8 88h5ZM1287 352h6v88h-6Z" />
        <path d="M1264 436h52v9h-52Z" />
      </g>

      {/* Gentleman, facing the lamp */}
      <g transform="translate(1085 468)">
        <path
          fill="#070d0f"
          d="M62 62c-6-6-9-14-8-23l-10-1c2-7 8-11 16-13C64 10 77 2 92 4c15 1 25 11 27 25l14 7c-3 5-10 6-16 5l1 9 7 12-7 3-1 9c-1 6-7 7-14 6l-1 9c14 6 24 16 30 34 10 30 14 70 14 104l-18 6 2 60-8 4-4 130h12c10 0 16 4 18 10h-52l-6-150-12 150H34c2-6 8-10 18-10h6L46 240l-30-6c-2-46 2-92 16-122 7-16 18-24 32-30 2-8 1-14-2-20Z"
        />
        <path d="M118 90c14 8 22 26 27 50 4 24 6 44 5 63l-9 3c0-44-6-86-23-116Z" fill="#c59a47" opacity="0.8" />
        <path d="M119 29l14 7c-3 5-10 6-16 5l1 9 7 12-7 3-1 9-3 3 1-18-4-14Z" fill="#c59a47" opacity="0.8" />
        <path d="M120 70h16c1 9 5 13 11 13V66h-9v8Z" fill="#070d0f" />
        <path d="m140 190 34 236" stroke="#070d0f" strokeWidth="6" strokeLinecap="round" />
      </g>

      {/* Railings */}
      <g fill="#070d0f">
        <path d="M0 790h1010v8H0ZM0 874h1010v8H0Z" />
        {Array.from({ length: 34 }, (_, i) => (
          <path key={i} d={`M${i * 30 + 8} 900V764l4-16 4 16v136Z`} />
        ))}
      </g>
      <rect y="760" width="1600" height="140" fill="url(#ground)" />
    </svg>
  )
}
