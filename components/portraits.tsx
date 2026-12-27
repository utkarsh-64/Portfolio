import type React from "react"

/** Flat mugshot illustrations, lit from the upper left. Eyes follow the pointer (see .eyes). */

function Mugshot({ id, bg, light, children }: { id: string; bg: string; light: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className="h-full w-full">
      <defs>
        <radialGradient id={`${id}-bg`} cx="0.3" cy="0.25" r="0.95">
          <stop offset="0" stopColor={light} />
          <stop offset="1" stopColor={bg} />
        </radialGradient>
        <pattern id={`${id}-hatch`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(48)">
          <path d="M0 0v5" stroke="#000" strokeOpacity="0.42" strokeWidth="1.6" />
        </pattern>
      </defs>
      <rect width="200" height="200" fill={`url(#${id}-bg)`} />
      {/* Height chart */}
      <g stroke="#000" strokeOpacity="0.16" strokeWidth="1.5">
        {[30, 65, 100, 135, 170].map((y) => (
          <path key={y} d={`M0 ${y}H200`} />
        ))}
      </g>
      {/* Pen strokes on the side away from the light */}
      <path d="M200 40v160H60c60-8 116-70 140-160Z" fill={`url(#${id}-hatch)`} />
      {children}
    </svg>
  )
}

function Eyes({ y = 96, gap = 13, color = "#1a1412" }: { y?: number; gap?: number; color?: string }) {
  return (
    <>
      <ellipse cx={100 - gap} cy={y} rx="7" ry="5" fill="#f6efdc" />
      <ellipse cx={100 + gap} cy={y} rx="7" ry="5" fill="#f6efdc" />
      <g className="eyes">
        <circle cx={100 - gap} cy={y} r="3.2" fill={color} />
        <circle cx={100 + gap} cy={y} r="3.2" fill={color} />
      </g>
    </>
  )
}

export function Moriarty() {
  return (
    <Mugshot id="moriarty" bg="#1f3d36" light="#6d9a83">
      <path d="M12 200c4-34 34-48 66-54h44c32 6 62 20 66 54Z" fill="#14201f" />
      <path d="M78 146 100 178l22-32-8-14H86Z" fill="#efe6d0" />
      <path d="m100 158-9-8v17l9-6 9 6v-17Z" fill="#7d1f1f" />
      <path d="M76 148 98 200H66l-8-46ZM124 148l-22 52h32l8-46Z" fill="#223331" />
      <path d="M70 84c0-26 14-38 30-38s30 12 30 38c0 30-12 60-30 60S70 114 70 84Z" fill="#d9bd9b" />
      <path d="M112 48c12 4 18 16 18 36 0 30-12 60-30 60 12-14 18-60 12-96Z" fill="#b08f6e" />
      <path d="M70 92c-8 2-6-20 0-24ZM130 92c8 2 6-20 0-24Z" fill="#8b8d88" />
      <Eyes />
      <path d="m78 86 16 4M122 86l-16 4" stroke="#5d5b56" strokeWidth="4" strokeLinecap="round" />
      <path d="M100 98l-5 18h9" stroke="#8d6d50" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M90 127q10-3 21 1" stroke="#6b3d32" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="113" cy="96" r="11" fill="none" stroke="#e0b651" strokeWidth="2.5" />
      <path d="M124 98q8 26 4 50" stroke="#e0b651" strokeWidth="1.5" fill="none" />
      <path d="M68 58 72 4h56l4 54Z" fill="#141b1b" />
      <path d="M72 4h18l-4 54H68Z" fill="#2c3b39" />
      <path d="M69 48h62l1 10H68Z" fill="#7d1f1f" />
      <path d="M48 60q52-12 104 0-6 9-52 9t-52-9Z" fill="#101616" />
    </Mugshot>
  )
}

export function Adler() {
  return (
    <Mugshot id="adler" bg="#5a2038" light="#c77b86">
      <path d="M66 70c-14 26-10 62 0 78h68c10-16 14-52 0-78Z" fill="#4a2417" />
      <path d="M18 200c6-30 36-40 66-46h32c30 6 60 16 66 46Z" fill="#26334f" />
      <path d="M84 154q16 34 32 0l-4-26H88Z" fill="#e9c6a6" />
      <path d="M86 141h28v7H86Z" fill="#161012" />
      <circle cx="100" cy="151" r="4.5" fill="#3fb39a" />
      <path d="M72 90c0-24 12-36 28-36s28 12 28 36c0 26-14 46-28 46S72 116 72 90Z" fill="#edcdae" />
      <path d="M114 58c10 6 14 18 14 32 0 26-14 46-28 46 12-14 20-50 14-78Z" fill="#cfa17f" />
      <Eyes y={94} gap={12} />
      <path d="M79 87q7-6 15-2M121 87q-7-6-15-2" stroke="#4a2417" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="m101 98-3 12h6" stroke="#b08060" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M91 120q9-6 18 0-9 8-18 0Z" fill="#a3231f" />
      <path d="M70 82c-2-24 10-34 30-34s34 8 30 34c-10-16-20-20-34-20S74 70 70 82Z" fill="#5f3020" />
      <path d="M30 62c22-26 52-36 88-30 26 4 46 10 54 22-34 2-66 0-92 6-22 4-36 10-50 2Z" fill="#1d2740" />
      <path d="M64 44c6-20 50-26 68-8l-4 14c-20-6-44-4-64 6Z" fill="#30406a" />
      <path d="M128 40c10-30 34-38 56-26-18 0-22 10-18 20-12-4-20 2-24 14Z" fill="#e4d6b4" />
      <path d="M130 42c14-20 26-26 46-28" stroke="#a99b78" strokeWidth="2" fill="none" />
    </Mugshot>
  )
}

export function Moran() {
  return (
    <Mugshot id="moran" bg="#6d4716" light="#dba64f">
      <path d="M8 200c4-36 36-48 70-54h44c34 6 66 18 70 54Z" fill="#5b2a20" />
      <path d="M76 148 100 200l24-52-10-10H86Z" fill="#7c3a2b" />
      <path d="M86 140h28l-14 22Z" fill="#efe6d0" />
      <g fill="#e0b651">
        <circle cx="100" cy="176" r="3" />
        <circle cx="100" cy="190" r="3" />
        <path d="M34 162h22v5H34ZM36 169h18l-9 13Z" />
      </g>
      <path d="M66 88c0-26 14-36 34-36s34 10 34 36c0 32-14 56-34 56S66 120 66 88Z" fill="#c98f66" />
      <path d="M116 54c12 4 18 14 18 34 0 32-14 56-34 56 14-16 22-56 16-90Z" fill="#a26c48" />
      <Eyes y={94} gap={14} />
      <path d="m76 82 18 5M124 82l-18 5" stroke="#3c2415" strokeWidth="6" strokeLinecap="round" />
      <path d="m126 98-6 20" stroke="#7d4530" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M100 98l-6 16h12" stroke="#8a5636" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M100 118c-10-6-26 0-36 14 14 2 28 2 36-6 8 8 22 8 36 6-10-14-26-20-36-14Z" fill="#4a2c19" />
      <path d="M58 70c0-34 18-50 42-50s42 16 42 50Z" fill="#d8c79f" />
      <path d="M58 70c0-34 18-50 42-50-14 10-22 26-22 50Z" fill="#efe2c0" />
      <path d="M58 60h84v10H58Z" fill="#7d6a42" />
      <path d="M40 72q60-14 120 0-14 9-60 9t-60-9Z" fill="#c4b184" />
      <circle cx="100" cy="19" r="4" fill="#7d6a42" />
    </Mugshot>
  )
}

export function Hound() {
  return (
    <Mugshot id="hound" bg="#12303a" light="#4f8a8f">
      <path d="M20 200c4-40 30-62 50-70h60c20 8 46 30 50 70Z" fill="#101a1d" />
      <path d="M58 84C40 60 34 34 42 16c18 8 32 26 38 44ZM142 84c18-24 24-50 16-68-18 8-32 26-38 44Z" fill="#101a1d" />
      <path d="M58 72C50 56 46 40 48 28c10 8 18 18 24 32Z" fill="#33525a" />
      <path d="M56 88c0-28 20-40 44-40s44 12 44 40c0 22-14 32-18 48-4 18-12 28-26 28s-22-10-26-28c-4-16-18-26-18-48Z" fill="#1c2b30" />
      <path d="M56 88c0-28 20-40 44-40-16 14-24 34-22 60 1 18 6 44 22 56-14 0-22-10-26-28-4-16-18-26-18-48Z" fill="#2f474e" />
      <path d="M86 118q14-10 28 0-2 12-14 14-12-2-14-14Z" fill="#070b0c" />
      <path d="M76 142q24 14 48 0l-4 12-5-6-5 9-5-7-5 8-5-8-5 7-5-9-5 6Z" fill="#eaf5dd" />
      <path d="M68 84q12-10 24 6-14 8-24-6ZM132 84q-12-10-24 6 14 8 24-6Z" fill="#d9ff7a" />
      <g className="eyes" fill="#25340b">
        <circle cx="81" cy="87" r="3" />
        <circle cx="119" cy="87" r="3" />
      </g>
    </Mugshot>
  )
}

export function PrimeSuspect() {
  return (
    <Mugshot id="prime" bg="#6f1715" light="#e2693c">
      <path d="M6 200c4-38 38-52 74-58h40c36 6 70 20 74 58Z" fill="#231c1b" />
      <path d="M68 150c-4-14 2-28 14-34l18 40 18-40c12 6 18 20 14 34l-32 50Z" fill="#3a2f2c" />
      <path d="M68 150c-4-14 2-28 14-34l18 40v44Z" fill="#544640" />
      <path d="M72 84h56c2 28-10 54-28 54S70 112 72 84Z" fill="#120d0d" />
      <ellipse cx="87" cy="105" rx="7.5" ry="5" fill="#f5c65d" />
      <ellipse cx="113" cy="105" rx="7.5" ry="5" fill="#f5c65d" />
      <g className="eyes" fill="#3a1206">
        <circle cx="87" cy="105" r="3" />
        <circle cx="113" cy="105" r="3" />
      </g>
      <path d="M62 78c2-34 10-52 24-54 8-1 8 6 14 6s8-7 16-6c14 2 20 20 22 54Z" fill="#2d2422" />
      <path d="M62 78c2-34 10-52 24-54 5 0 7 2 9 4-10 10-14 28-15 50Z" fill="#56453f" />
      <path d="M62 66h76l1 13H61Z" fill="#a3231f" />
      <path d="M26 82c20-10 46-10 74-10s54 0 74 10c-14 12-42 14-74 14S40 94 26 82Z" fill="#1b1514" />
      <path d="M26 82c20-10 46-10 74-10-30 3-50 7-60 18-6-2-10-4-14-8Z" fill="#4a3b36" />
    </Mugshot>
  )
}
