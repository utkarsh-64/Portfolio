"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { Clue } from "@/components/clues"

/* Every layer shares one 1600×900 stage anchored to the bottom, so they line up at any size. */
const VIEW = { viewBox: "0 0 1600 900", className: "absolute inset-0 h-full w-full" }

/** Below this width the stage is framed on the lamp instead of its centre. Same numbers as .stage in globals.css. */
const WIDE = 1024
const FOCUS = 0.744
const LAMP = { x: 1290 / 1600, y: 395 / 900 }

/** Where the lamp sits in a hero of the given size (0–1, origin bottom left), so the fog can be lit from it. */
export function lampPosition(width: number, height: number) {
  const stage = Math.max(width, (height * 16) / 9)
  const left = Math.max(width / 2 - stage * (width < WIDE ? FOCUS : 0.5), width - stage)
  return { x: (left + LAMP.x * stage) / width, y: (((stage * 9) / 16) * (1 - LAMP.y)) / height }
}

/** Covers its parent like a background image, keeping the bottom edge and the focus point in view. */
export function Stage({ children }: { children: React.ReactNode }) {
  return (
    <div className="pointer-events-none absolute inset-0">
      <div
        className="stage absolute bottom-0 aspect-video"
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

/** Where the far bank meets the river */
export const WATERLINE = 690

const spires = [700, 742, 784, 826, 868]
const arches = Array.from({ length: 8 }, (_, i) => 1014 + i * 90)

/** Everything on the far bank, shared with the river so that it can mirror it. */
export const SKYLINE_SHAPES = [
  // St Paul's
  "M250 900V640h40v-60h30v-40c0-50 36-84 80-90v-34h12v34c44 6 80 40 80 90v40h30v60h40v260Z",
  "M399 380h14v40h-14ZM392 390h28v7h-28Z",
  "M222 900V600l16-34 16 34v300ZM558 900V600l16-34 16 34v300Z",
  // Parliament
  "M680 900V650h230v250Z",
  ...spires.map((x) => `M${x - 10} 660v-34l10-34 10 34v34Z`),
  // Wharves
  "M-10 900V662h60v-14h44v20h70v-12h50v244ZM590 900V668h40v-22h50v254Z",
  // Clock tower
  "M926 900V392h88v508Z",
  "M918 392v-16h104v16ZM918 300h104v84H918Z",
  "M922 300 938 262h64l16 38ZM942 262v-26h56v26ZM938 236l32-84 32 84ZM967 160v-40h6v40Z",
  // Westminster Bridge
  "M1010 652h640v9h-640Z",
  ...arches.map((x) => `M${x - 6} 660h96v${WATERLINE - 660}h-6q-42-46-84 0h-6Z`),
]

/** Pen strokes for the side away from the light, as in the old magazine drawings. */
const Hatch = ({ id, color, opacity }: { id: string; color: string; opacity: number }) => (
  <pattern id={id} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(48)">
    <path d="M0 0v6" stroke={color} strokeOpacity={opacity} strokeWidth="2.2" />
  </pattern>
)

/** The far bank: St Paul's, Parliament and the bridge. The clock shows the time where the visitor is. */
export function Skyline() {
  const [time, setTime] = useState<{ h: number; m: number } | null>(null)

  useEffect(() => {
    const update = () => {
      const now = new Date()
      setTime({ h: now.getHours(), m: now.getMinutes() })
      id = window.setTimeout(update, 60_050 - (now.getTime() % 60_000)) // right as the minute turns
    }
    let id = 0
    update()
    return () => window.clearTimeout(id)
  }, [])

  return (
    <svg {...VIEW} aria-hidden="true">
      <defs>
        <Hatch id="far-hatch" color="#142c2d" opacity={0.5} />
        <clipPath id="far-bank">
          {SKYLINE_SHAPES.map((d) => (
            <path key={d} d={d} />
          ))}
        </clipPath>
        <linearGradient id="far-haze" x2="0" y2="1">
          <stop offset="0" stopColor="#7e9a88" stopOpacity="0" />
          <stop offset="1" stopColor="#7e9a88" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id="moonlit">
          <stop offset="0" stopColor="#a9bda0" stopOpacity="0" />
          <stop offset="1" stopColor="#c3d0ae" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id="water" x2="0" y2="1">
          <stop offset="0" stopColor="#5f7c70" />
          <stop offset="0.3" stopColor="#24474a" />
          <stop offset="1" stopColor="#0c1c1f" />
        </linearGradient>
        <radialGradient id="clock-glow">
          <stop offset="0.3" stopColor="#f7dd94" stopOpacity="0.5" />
          <stop offset="1" stopColor="#f7dd94" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g fill="#2f5250">
        {SKYLINE_SHAPES.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      {/* Light and shade, kept inside the buildings. The moon stands to the right. */}
      <g clipPath="url(#far-bank)">
        <path d="M222 540h32v200h-32ZM250 560h70v180h-70ZM320 420h54c-20 40-26 90-26 130h-28ZM400 640h36v60h-36ZM558 540h14v160h-14ZM680 650h40v50h-40ZM918 230h26v470h-26Z" fill="url(#far-hatch)" />
        {spires.map((x) => (
          <path key={x} d={`M${x - 10} 590h10v70h-10ZM${x + 14} 650h9v50h-9Z`} fill="url(#far-hatch)" />
        ))}
        <path d="M440 452c-6 30-4 60-2 88M400 452c0 30-1 60-1 88M366 470c-10 24-14 46-14 70M470 474c10 22 14 42 15 66" stroke="#21403f" strokeWidth="3" fill="none" />
        <path d="M436 440h60v100h-60ZM500 570h52v130h-52ZM574 560h18v140h-18ZM238 560h18v140h-18ZM980 230h42v470h-42ZM890 650h22v50h-22Z" fill="url(#moonlit)" />
        {[938, 954, 970, 986].map((x) => (
          <path key={x} d={`M${x} 410h5v280h-5Z`} fill="#1d3b3a" fillOpacity="0.6" />
        ))}
        {[318, 344, 370, 396, 422, 448, 474].map((x) => (
          <path key={x} d={`M${x} 596h9v34h-9Z`} fill="#1d3b3a" fillOpacity="0.7" />
        ))}
        {[694, 716, 738, 760, 782, 804, 848, 870, 20, 64, 110, 176, 606, 652].map((x, i) => (
          <path key={x} d={`M${x} ${666 + (i % 3) * 5}h5v7h-5Z`} fill="#f3c765" fillOpacity={0.5 + (i % 3) * 0.2} />
        ))}
        <rect y="470" width="1600" height="222" fill="url(#far-haze)" />
      </g>
      {/* Lamps on the bridge */}
      {[1066, 1156, 1246, 1336].map((x) => (
        <g key={x}>
          <circle cx={x} cy="636" r="16" fill="url(#clock-glow)" />
          <path d={`M${x - 1} 638h2v15h-2Z`} fill="#2f5250" />
          <circle cx={x} cy="636" r="3.2" fill="#ffe7a3" />
        </g>
      ))}
      <circle cx="970" cy="342" r="92" fill="url(#clock-glow)" />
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
      <rect y={WATERLINE} width="1600" height={900 - WATERLINE} fill="url(#water)" />
    </svg>
  )
}

/* x, width, roof height, gable? */
const houses: [number, number, number, boolean][] = [
  [-20, 170, 560, true],
  [1310, 150, 600, true],
  [1460, 170, 545, false],
]

/** Houses on this side of the river, with somebody still up at 221B. */
export function Rooftops() {
  return (
    <svg {...VIEW} aria-hidden="true">
      <defs>
        <Hatch id="near-hatch" color="#060f11" opacity={0.75} />
        <linearGradient id="wall" x2="0" y2="1">
          <stop offset="0" stopColor="#234147" />
          <stop offset="1" stopColor="#0f2124" />
        </linearGradient>
        <linearGradient id="lamplit">
          <stop offset="0" stopColor="#f5c65d" stopOpacity="0.38" />
          <stop offset="1" stopColor="#f5c65d" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="pane-glow">
          <stop stopColor="#e9b34b" stopOpacity="0.45" />
          <stop offset="1" stopColor="#e9b34b" stopOpacity="0" />
        </radialGradient>
      </defs>
      {houses.map(([x, w, y, gable], i) => (
        <g key={x}>
          {/* Chimney, lit on the side of the lamp */}
          <path d={`M${x + w * 0.68} ${y + 10}v-86h34v86Z`} fill="#142a2d" />
          <path d={`M${x + w * 0.68 + 18} ${y + 10}v-86h16v86Z`} fill="url(#near-hatch)" />
          <path d={`M${x + w * 0.68 - 4} ${y - 78}h42v7h-42Z`} fill="#1d383c" />
          {[2, 13, 24].map((d) => (
            <path key={d} d={`M${x + w * 0.68 + d} ${y - 78}v-17h8v17Z`} fill="#142a2d" />
          ))}
          <path d={gable ? `M${x} 900V${y}l${w / 2}-62 ${w / 2} 62V900Z` : `M${x} 900V${y}h${w}V900Z`} fill="url(#wall)" />
          {/* The side away from the light */}
          <path d={gable ? `M${x + w / 2} ${y - 62}l${w / 2} 62V900h-${w * 0.2}V${y + 6}Z` : `M${x + w * 0.8} ${y}h${w * 0.2}V900h-${w * 0.2}Z`} fill="url(#near-hatch)" />
          {gable ? (
            <>
              <path d={`M${x - 8} ${y + 8}l${w / 2 + 8}-68 ${w / 2 + 8} 68v-12l-${w / 2 + 8}-68-${w / 2 + 8} 68Z`} fill="#0d1d20" />
              <path d={`M${x} ${y + 12}l${w / 2}-62 ${w / 2} 62v10l-${w / 2}-60-${w / 2} 60Z`} fill="#050c0e" fillOpacity="0.5" />
            </>
          ) : (
            <>
              <path d={`M${x - 6} ${y - 12}h${w + 12}v14h-${w + 12}Z`} fill="#1d383c" />
              <path d={`M${x} ${y + 2}h${w}v12h-${w}Z`} fill="#050c0e" fillOpacity="0.55" />
            </>
          )}
          {/* A few courses of brick */}
          <path
            d={Array.from({ length: 16 }, (_, k) => `M${x + ((k * 53) % (w - 34))} ${y + 28 + k * 17}h${12 + ((k * 7) % 14)}`).join("")}
            stroke="#345459"
            strokeOpacity="0.55"
            strokeWidth="3"
          />
          {i > 0 && <rect x={x} y={y - 10} width={w * 0.6} height={330} fill="url(#lamplit)" fillOpacity={i === 1 ? 1 : 0.4} />}
          {i !== 1 &&
            [0.18, 0.56].flatMap((fx, col) =>
              [36, 116, 196].map((dy, row) => {
                const lit = (i * 4 + col * 3 + row * 7) % 5 === 0
                return (
                  <g key={`${fx}-${dy}`}>
                    {lit && <circle cx={x + w * fx + 15} cy={y + dy + 23} r="58" fill="url(#pane-glow)" />}
                    <path d={`M${x + w * fx} ${y + dy}h30v46h-30Z`} fill={lit ? "#e9b34b" : "#0a181b"} />
                    <path d={`M${x + w * fx + 14} ${y + dy}h2v46h-2ZM${x + w * fx} ${y + dy + 21}h30v2h-30Z`} fill="#0d1e21" />
                    <path d={`M${x + w * fx - 4} ${y + dy + 46}h38v5h-38Z`} fill="#2c4b50" />
                  </g>
                )
              }),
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

const FIGURE =
  "M62 62c-6-6-9-14-8-23l-10-1c2-7 8-11 16-13C64 10 77 2 92 4c15 1 25 11 27 25l14 7c-3 5-10 6-16 5l1 9 7 12-7 3-1 9c-1 6-7 7-14 6l-1 9c14 6 24 16 30 34 10 30 14 70 14 104l-18 6 2 60-8 4-4 130h12c10 0 16 4 18 10h-52l-6-150-12 150H34c2-6 8-10 18-10h6L46 240l-30-6c-2-46 2-92 16-122 7-16 18-24 32-30 2-8 1-14-2-20Z"

/** The embankment: a gas lamp, railings and a gentleman who has been standing there for some time. */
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
        <linearGradient id="paving" x2="0" y2="1">
          <stop stopColor="#2c4243" />
          <stop offset="1" stopColor="#101d1f" />
        </linearGradient>
        <radialGradient id="wet">
          <stop stopColor="#ffd98a" stopOpacity="0.75" />
          <stop offset="0.45" stopColor="#f5c65d" stopOpacity="0.28" />
          <stop offset="1" stopColor="#f5c65d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cast" x1="1" x2="0">
          <stop stopColor="#020607" stopOpacity="0.85" />
          <stop offset="1" stopColor="#020607" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="iron">
          <stop stopColor="#1f3033" />
          <stop offset="0.4" stopColor="#091113" />
          <stop offset="1" stopColor="#050a0b" />
        </linearGradient>
        <Hatch id="street-hatch" color="#020607" opacity={0.6} />
        <clipPath id="figure">
          <path d={FIGURE} />
        </clipPath>
      </defs>
      {/* Wet paving stones */}
      <path d="M0 866h1600v34H0Z" fill="url(#paving)" />
      <path d="M0 862h1600v7H0Z" fill="#3c5553" />
      <path d={Array.from({ length: 27 }, (_, i) => `M${i * 62 + 20} 869l${(i - 20) * 1.6} 31`).join("")} stroke="#0a1517" strokeOpacity="0.6" strokeWidth="2" />
      <g className="flicker">
        <circle cx="1290" cy="395" r="330" fill="url(#lamp)" />
      </g>
      <ellipse cx="1290" cy="884" rx="360" ry="26" fill="url(#wet)" />
      {/* Soft shadows, falling away from the lamp */}
      <path d="M1180 890 720 878c-20 6-10 14 10 16l450 6Z" fill="url(#cast)" />
      <path d="M1170 893l-330-6 330 13Z" fill="#020607" fillOpacity="0.4" />

      {/* Lamp */}
      <g fill="#091113">
        <path fill="url(#iron)" d="M1283 440h14v440h-14ZM1274 640h32v14h-32ZM1268 850h44l10 50h-64ZM1278 470h24v10h-24ZM1240 486h100v7h-100Z" />
        <circle cx="1240" cy="489" r="8" />
        <circle cx="1340" cy="489" r="8" />
        <path d="M1258 352h64l-10 88h-44Z" fill="#ffe7a3" className="flicker" />
        <path d="M1250 352l40-34 40 34ZM1284 318v-16h12v16Z" />
        <path d="M1258 352h5l8 88h-5ZM1322 352h-5l-8 88h5ZM1287 352h6v88h-6Z" />
        <path d="M1264 436h52v9h-52Z" />
      </g>
      <path d="M1291 500h5v136h-5ZM1291 656h5v192h-5ZM1282 850h28l8 48h-20Z" fill="url(#street-hatch)" />
      <path d="M1285 450v190M1285 656v194M1242 487h90" stroke="#d9ab55" strokeOpacity="0.55" strokeWidth="1.6" />

      {/* Gentleman, facing the lamp */}
      <g transform="translate(1085 468)">
        <path
          fill="#070d0f"
          d={FIGURE}
        />
        <path d="M118 90c14 8 22 26 27 50 4 24 6 44 5 63l-9 3c0-44-6-86-23-116Z" fill="#c59a47" opacity="0.8" />
        <path d="M119 29l14 7c-3 5-10 6-16 5l1 9 7 12-7 3-1 9-3 3 1-18-4-14Z" fill="#c59a47" opacity="0.8" />
        {/* Folds of the coat, and the shadow under the hat */}
        <path clipPath="url(#figure)" d="M10 90h46v170H10ZM40 236h34l-6 160H40Z" fill="url(#street-hatch)" />
        <path d="M120 70h16c1 9 5 13 11 13V66h-9v8Z" fill="#070d0f" />
        <path d="m140 190 34 236" stroke="#070d0f" strokeWidth="6" strokeLinecap="round" />
      </g>

      {/* Railings */}
      <g stroke="#7f9a8a" strokeOpacity="0.4" strokeWidth="1.4">
        <path d="M0 789h1010" />
        {Array.from({ length: 34 }, (_, i) => (
          <path key={i} d={`M${i * 30 + 16.6} 768v94`} />
        ))}
      </g>
      <g fill="#070d0f">
        <path d="M0 790h1010v8H0ZM0 874h1010v8H0Z" />
        {Array.from({ length: 34 }, (_, i) => (
          <path key={i} d={`M${i * 30 + 8} 900V764l4-16 4 16v136Z`} />
        ))}
      </g>
      <rect y="810" width="1600" height="90" fill="url(#ground)" />
    </svg>
  )
}
