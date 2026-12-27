import type React from "react"

const GAS = "#f5c65d"
const PAPER = "#eadfc4"
const INK = "#0f0c0c"
const BLOOD = "#b3201c"

const gear = (cx: number, cy: number, r: number, teeth: number, fill: string) => (
  <g fill={fill}>
    <circle cx={cx} cy={cy} r={r} />
    {Array.from({ length: teeth }, (_, i) => (
      <rect key={i} x={cx - r * 0.13} y={cy - r * 1.22} width={r * 0.26} height={r * 0.4} transform={`rotate(${(i * 360) / teeth} ${cx} ${cy})`} />
    ))}
  </g>
)

const cube = (x: number, y: number, s: number, top: string, left: string, right: string) => {
  const w = s * 0.866
  const h = s / 2
  return (
    <g key={`${x},${y}`}>
      <path d={`M${x} ${y}l${w} ${h}l${-w} ${h}l${-w} ${-h}Z`} fill={top} />
      <path d={`M${x - w} ${y + h}l${w} ${h}v${s}l${-w} ${-h}Z`} fill={left} />
      <path d={`M${x + w} ${y + h}l${-w} ${h}v${s}l${w} ${-h}Z`} fill={right} />
    </g>
  )
}

type Scene = { sky: [string, string]; light: [number, number]; draw: React.ReactNode }

/*
 * One picture per exhibit, on a 400×520 plate. The subject sits around (200, 210) because the title
 * covers the lower part, and backgrounds run far past the sides so that wide cards are filled too.
 */
const scenes: [string, Scene][] = [
  // A letter under the magnifying glass
  ["Non-Voice", {
    sky: ["#7d2c3c", "#2a0d15"],
    light: [235, 190],
    draw: (
      <>
        <g transform="rotate(-9 190 230)">
          <path d="M70 150h240v160H70Z" fill={PAPER} />
          <path d="M70 310l92-86M310 310l-92-86" stroke="#b9a67c" strokeWidth="4" />
          <path d="M70 150l120 98 120-98Z" fill="#d8c9a3" stroke="#b9a67c" strokeWidth="4" strokeLinejoin="round" />
          <circle cx="190" cy="244" r="22" fill={BLOOD} />
          <circle cx="190" cy="244" r="13" fill="none" stroke="#7a1310" strokeWidth="3" />
        </g>
        <path d="M296 272l62 74" stroke={INK} strokeWidth="24" strokeLinecap="round" />
        <circle cx="250" cy="216" r="70" fill="#fff6dd" fillOpacity="0.9" stroke={INK} strokeWidth="13" />
        <circle cx="250" cy="216" r="61" fill="none" stroke={GAS} strokeWidth="4" />
        <path d="M220 218l22 23 40-48" fill="none" stroke={BLOOD} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  }],
  // Time turning into money
  ["Retirement", {
    sky: ["#2f6d68", "#0b2224"],
    light: [200, 200],
    draw: (
      <>
        <path d="M128 96h144c0 62-54 78-54 114s54 52 54 114H128c0-62 54-78 54-114s-54-52-54-114Z" fill="#d9ede2" fillOpacity="0.28" stroke={PAPER} strokeWidth="5" />
        <path d="M150 142h100c-10 34-42 40-46 62h-8c-4-22-36-28-46-62Z" fill={GAS} />
        <path d="M200 200v92" stroke={GAS} strokeWidth="5" />
        <path d="M136 320c6-28 40-46 64-46s58 18 64 46Z" fill={GAS} />
        <path d="M108 78h184v20H108ZM108 322h184v20H108Z" fill={INK} />
        <path d="M118 98v224M282 98v224" stroke={INK} strokeWidth="9" />
        {[[52, 5], [348, 8]].map(([x, n]) =>
          Array.from({ length: n }, (_, i) => (
            <g key={`${x}${i}`}>
              <rect x={x - 32} y={328 - i * 17} width="64" height="14" rx="5" fill={i % 2 ? "#d9a23c" : GAS} />
              <path d={`M${x - 18} ${328 - i * 17}v14M${x} ${328 - i * 17}v14M${x + 18} ${328 - i * 17}v14`} stroke="#8f6419" strokeWidth="2" />
            </g>
          )),
        )}
        <path d="M-600 342H1000V520H-600Z" fill="#071718" />
      </>
    ),
  }],
  // A thinking automaton
  ["Agentic", {
    sky: ["#7a2b3b", "#230b12"],
    light: [200, 170],
    draw: (
      <>
        <path d="M66 372c6-62 58-82 134-82s128 20 134 82v148H66Z" fill="#1c0d11" />
        <path d="M164 262h72v44h-72Z" fill="#8a6a35" />
        <path d="M112 128c0-52 40-80 88-80s88 28 88 80v84c0 40-34 66-88 66s-88-26-88-66Z" fill="#c79a4b" />
        <path d="M200 48c48 0 88 28 88 80v84c0 40-34 66-88 66Z" fill="#9c7534" />
        <path d="M128 118c0-36 32-56 72-56s72 20 72 56Z" fill="#2b1216" />
        {gear(172, 96, 19, 9, GAS)}
        {gear(212, 88, 14, 8, PAPER)}
        {gear(236, 108, 10, 7, "#d98e3a")}
        <circle cx="166" cy="164" r="22" fill={INK} />
        <circle cx="234" cy="164" r="22" fill={INK} />
        <circle cx="166" cy="164" r="11" fill="#ffe9a8" />
        <circle cx="234" cy="164" r="11" fill="#ffe9a8" />
        <path d="M156 222h88v24h-88Z" fill={INK} />
        <path d="M170 222v24M185 222v24M200 222v24M215 222v24M230 222v24" stroke="#c79a4b" strokeWidth="4" />
        <path d="M100 150h14v48h-14ZM286 150h14v48h-14Z" fill="#6d4f22" />
        <path d="M200 48V22" stroke="#c79a4b" strokeWidth="6" />
        <circle cx="200" cy="18" r="9" fill={BLOOD} />
        {gear(200, 366, 32, 10, "#8a6a35")}
        <circle cx="200" cy="366" r="13" fill="#1c0d11" />
      </>
    ),
  }],
  // The mind, mapped
  ["Mental Health", {
    sky: ["#96692a", "#2c1b08"],
    light: [200, 150],
    draw: (
      <>
        <path d="M126 380c4-40 0-60-14-84-34-54-28-150 34-190 58-36 142-18 162 48 6 22 4 42 12 62l22 42c4 8-2 12-18 16 2 34-2 58-26 60-18 2-36-4-42 10-4 12 2 24 8 36Z" fill={PAPER} />
        <path d="M150 128c28-34 92-40 124-6 18 20 18 48 8 66-34 8-110 10-146-2-6-20-2-42 14-58Z" fill="#c9a765" />
        <path d="M206 100c-8 28-6 62 2 92M134 158c40-14 100-16 154-2M168 112c10 20 8 58 0 78M248 106c-6 24-4 56 6 82" fill="none" stroke="#6b4818" strokeWidth="4" />
        <path d="M176 134c-8-8-20 2-12 12l12 12 12-12c8-10-4-20-12-12Z" fill={BLOOD} />
        <path d="M222 122h18M222 131h14" stroke="#6b4818" strokeWidth="4" strokeLinecap="round" />
        <circle cx="286" cy="222" r="6" fill={INK} />
        <path d="M304 288c-12 2-22 0-30-4" stroke="#8a6a35" strokeWidth="5" strokeLinecap="round" />
        <path d="M84 380h250v140H84Z" fill="#1d1206" />
      </>
    ),
  }],
  // An impossible building made of blocks
  ["Interactive 3D", {
    sky: ["#7a2c3c", "#200a11"],
    light: [210, 130],
    draw: (
      <>
        <path d="M-600 300H1000M-600 340H1000M-600 392H1000M200 250L-300 520M200 250L700 520M200 250L60 520M200 250L340 520" stroke={GAS} strokeOpacity="0.16" strokeWidth="2" />
        {[[0, 0, 3], [1, 0, 1], [0, 1, 2], [1, 1, 1]].flatMap(([i, j, height]) =>
          Array.from({ length: height }, (_, k) => cube(200 + (i - j) * 61.5, 210 + (i + j) * 35.5 - k * 71, 71, GAS, "#a3422f", "#5a1a25")),
        )}
        <path d="M200 68l61.5 35.500v71l-61.5 35.500-61.5-35.500v-71Z" fill="none" stroke={PAPER} strokeWidth="3" strokeDasharray="7 7" />
      </>
    ),
  }],
  // A model growing under glass
  ["Data2Model", {
    sky: ["#2d6a69", "#081d20"],
    light: [200, 190],
    draw: (
      <>
        <path d="M96 336V178c0-66 44-112 104-112s104 46 104 112v158Z" fill="#cdeee2" fillOpacity="0.16" stroke={PAPER} strokeWidth="5" />
        <circle cx="200" cy="54" r="12" fill={PAPER} />
        <path d="M120 188c4-46 26-78 58-92" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="8" strokeLinecap="round" />
        <g stroke={GAS} strokeWidth="3" strokeOpacity="0.8">
          {[150, 206, 262].flatMap((a) => [128, 178, 228, 278].map((b) => <path key={`${a}${b}`} d={`M144 ${a}L200 ${b}`} />))}
          {[128, 178, 228, 278].flatMap((b) => [178, 234].map((c) => <path key={`${b}${c}`} d={`M200 ${b}L258 ${c}`} />))}
        </g>
        {[150, 206, 262].map((y) => <circle key={y} cx="144" cy={y} r="12" fill={PAPER} />)}
        {[128, 178, 228, 278].map((y) => <circle key={y} cx="200" cy={y} r="12" fill={GAS} />)}
        {[178, 234].map((y) => <circle key={y} cx="258" cy={y} r="13" fill="#e2603f" />)}
        <path d="M74 334h252v18H74ZM92 352h216v22H92Z" fill="#6b4218" />
        <circle cx="200" cy="363" r="7" fill={BLOOD} />
        <path d="M-600 374H1000V520H-600Z" fill="#06161a" />
      </>
    ),
  }],
  // London, drawn as a chart
  ["Vizquery", {
    sky: ["#35706c", "#0a2326"],
    light: [306, 96],
    draw: (
      <>
        <circle cx="306" cy="96" r="38" fill="#f3e9c8" />
        {[[-150, 110], [-90, 170], [-30, 130], [30, 90], [82, 140], [134, 112], [186, 190], [238, 160], [290, 236], [342, 204], [402, 150], [460, 190], [520, 120]].map(([x, h], i) => (
          <g key={x}>
            <rect x={x} y={350 - h} width="44" height={h} fill={i % 2 ? "#102f31" : "#0c2527"} />
            {Array.from({ length: Math.floor(h / 26) - 1 }, (_, n) => (
              <path key={n} d={`M${x + 9} ${364 - h + n * 26}h9v12h-9ZM${x + 26} ${364 - h + n * 26}h9v12h-9Z`} fill={(i + n) % 3 ? GAS : "#24484a"} />
            ))}
          </g>
        ))}
        <path d="M-128 226L-68 166L-8 206L52 246L104 196L156 224L208 146L260 176L312 100L364 132" fill="none" stroke={BLOOD} strokeWidth="6" strokeLinejoin="round" />
        {[[52, 246], [104, 196], [156, 224], [208, 146], [260, 176], [312, 100], [364, 132]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="9" fill={PAPER} stroke={BLOOD} strokeWidth="5" />)}
        <path d="M-600 350H1000V520H-600Z" fill="#071a1c" />
      </>
    ),
  }],
  // The all-seeing reader
  ["Axion", {
    sky: ["#565a90", "#15162b"],
    light: [200, 180],
    draw: (
      <>
        <path d="M104 78h150l46 46v240H104Z" fill={PAPER} transform="rotate(5 200 220)" />
        <path d="M94 74h150l46 46v240H94Z" fill="#f4ecd6" />
        <path d="M244 74v46h46Z" fill="#c9b98f" />
        <path d="M120 108h92M120 128h70" stroke="#a89a74" strokeWidth="7" strokeLinecap="round" />
        <path d="M122 278h140M122 300h112M122 322h128" stroke="#a89a74" strokeWidth="7" strokeLinecap="round" />
        <path d="M112 204c34-46 126-46 160 0-34 46-126 46-160 0Z" fill="#fff" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
        <circle cx="192" cy="204" r="29" fill="#565a90" />
        <circle cx="192" cy="204" r="14" fill={INK} />
        <circle cx="201" cy="195" r="6" fill="#fff" />
        <path d="M192 156v-14M152 164l-8-12M232 164l8-12" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <path d="M232 296h52v24h-52Z" fill="none" stroke={BLOOD} strokeWidth="5" transform="rotate(-9 258 308)" />
      </>
    ),
  }],
  // A sitar and the sound it makes
  ["Hindustani", {
    sky: ["#2c6764", "#091f22"],
    light: [190, 220],
    draw: (
      <>
        {[-560, -240, 80, 400, 720].map((x) => (
          <path key={x} d={`M${x} 206q20-60 40 0t40 0t40 0t40 0q20-96 40 0t40 0t40 0t40 0`} fill="none" stroke={GAS} strokeOpacity="0.35" strokeWidth="5" />
        ))}
        <g transform="rotate(24 200 220)">
          <path d="M187 40h26v210h-26Z" fill="#5b3214" />
          <path d="M182 24h36v26h-36Z" fill="#3a1e0a" />
          {[64, 86, 108, 130, 152, 174, 196].map((y) => <path key={y} d={`M185 ${y}h30`} stroke={GAS} strokeWidth="4" />)}
          {[34, 60, 88, 116].map((y) => <circle key={y} cx={y % 8 ? 176 : 224} cy={y} r="7" fill={PAPER} />)}
          <circle cx="200" cy="300" r="70" fill="#a65f24" />
          <path d="M200 230a70 70 0 0 1 0 140Z" fill="#7d4417" />
          <circle cx="200" cy="300" r="50" fill="none" stroke={GAS} strokeWidth="3" strokeDasharray="4 8" />
          <path d="M172 314h56v9h-56Z" fill={PAPER} />
          <path d="M194 40v278M200 40v278M206 40v278" stroke="#f7ecd0" strokeWidth="1.6" />
        </g>
      </>
    ),
  }],
  // The bank, after hours
  ["Loan", {
    sky: ["#4f6f3b", "#141f0e"],
    light: [200, 230],
    draw: (
      <>
        <path d="M58 160L200 76l142 84Z" fill={PAPER} />
        <path d="M100 152l100-58 100 58Z" fill="#c9b98f" />
        <circle cx="200" cy="130" r="17" fill={GAS} stroke="#8f6419" strokeWidth="4" />
        <path d="M66 164h268v22H66Z" fill="#d8c9a3" />
        <path d="M78 186h244v132H78Z" fill="#1c2a14" />
        <path d="M170 212h60v106h-60Z" fill={GAS} />
        <path d="M200 212v106M170 250h60" stroke="#8f6419" strokeWidth="4" />
        {[88, 134, 242, 288].map((x) => (
          <g key={x}>
            <path d={`M${x} 190h24v124h-24Z`} fill={PAPER} />
            <path d={`M${x + 16} 190h8v124h-8Z`} fill="#b9a67c" />
          </g>
        ))}
        <path d="M62 316h276v16H62ZM46 332h308v16H46ZM30 348h340v18H30Z" fill="#d8c9a3" />
        <path d="M-600 366H1000V520H-600Z" fill="#0d150a" />
      </>
    ),
  }],
  // The shop on the corner
  ["BDM", {
    sky: ["#7a5278", "#1e1220"],
    light: [200, 240],
    draw: (
      <>
        <path d="M72 96h256v270H72Z" fill="#2c1a2e" />
        <path d="M92 112h216v40H92Z" fill={INK} />
        <path d="M112 132h20M142 132h46M198 132h30M238 132h50" stroke={GAS} strokeWidth="7" strokeLinecap="round" />
        <path d="M94 214h126v112H94Z" fill={GAS} />
        <path d="M108 326v-28h20v28M140 326v-52h20v52M172 326v-78h20v78" fill={BLOOD} />
        <path d="M238 214h68v152h-68Z" fill="#573a56" />
        <path d="M250 226h44v62h-44Z" fill={GAS} />
        <circle cx="296" cy="304" r="5" fill={GAS} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path key={i} d={`M${60 + i * 40} 160h40v46a20 20 0 0 1-40 0Z`} fill={i % 2 ? PAPER : BLOOD} />
        ))}
        <path d="M-600 366H1000V520H-600Z" fill="#150c17" />
      </>
    ),
  }],
  // Under the floodlights
  ["Sportans", {
    sky: ["#36648c", "#0a1826"],
    light: [200, 170],
    draw: (
      <>
        <path d="M40 60L150 350H-120ZM360 60L250 350H520Z" fill="#fff3c4" fillOpacity="0.14" />
        {[40, 360].map((x) => (
          <g key={x}>
            <path d={`M${x - 4} 90h8v270h-8Z`} fill={INK} />
            <path d={`M${x - 36} 46h72v44h-72Z`} fill={INK} />
            {[-22, 0, 22].flatMap((dx) => [58, 77].map((y) => <circle key={`${dx}${y}`} cx={x + dx} cy={y} r="7" fill="#fff3c4" />))}
          </g>
        ))}
        <path d="M134 108h132c0 92-20 138-66 138s-66-46-66-138Z" fill={GAS} />
        <path d="M200 108h66c0 92-20 138-66 138Z" fill="#cf9430" />
        <path d="M136 126H98c0 54 22 74 54 76M264 126h38c0 54-22 74-54 76" fill="none" stroke={GAS} strokeWidth="12" />
        <path d="M188 244h24v44h-24Z" fill="#cf9430" />
        <path d="M154 288h92v22h-92ZM138 310h124v40H138Z" fill={INK} />
        <path d="M200 134l11 24 26 3-19 18 5 26-23-13-23 13 5-26-19-18 26-3Z" fill={PAPER} />
        <path d="M-600 350H1000V520H-600Z" fill="#12301f" />
        <path d="M-600 372H1000" stroke={PAPER} strokeOpacity="0.4" strokeWidth="4" />
      </>
    ),
  }],
  // Covered, whatever the weather
  ["Health Insurance", {
    sky: ["#2f6a69", "#081d20"],
    light: [200, 230],
    draw: (
      <>
        {Array.from({ length: 44 }, (_, i) => (
          <path key={i} d={`M${-560 + ((i * 97) % 1500)} ${30 + ((i * 61) % 300)}l-9 30`} stroke="#bfe0da" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
        ))}
        <path d="M200 70v230c0 30 40 30 40 2" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
        <path d="M52 190c4-72 66-116 148-116s144 44 148 116c-14-18-36-18-50 0-14-18-36-18-49 0-14-18-36-18-49 0-14-18-36-18-49 0-14-18-36-18-49 0-14-18-36-18-50 0Z" fill={BLOOD} />
        <path d="M200 74c-34 22-49 62-49 116 13-18 35-18 49 0 14-18 35-18 49 0 0-54-15-94-49-116Z" fill="#d8463c" />
        <path d="M200 338c-46-34-70-56-70-86 0-36 48-46 70-14 22-32 70-22 70 14 0 30-24 52-70 86Z" fill={PAPER} />
        <path d="M134 268h38l12-28 20 58 16-42 8 12h38" fill="none" stroke={BLOOD} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  }],
]

/** The picture for a project, matched on the start of its title. */
export default function ProjectArt({ title, id, align, className }: { title: string; id: string; align: string; className?: string }) {
  const scene = scenes.find(([start]) => title.startsWith(start))?.[1] ?? scenes[0][1]
  return (
    <svg viewBox="0 0 400 520" preserveAspectRatio={align} aria-hidden="true" className={className} style={{ background: scene.sky[1] }}>
      <defs>
        <linearGradient id={`${id}-sky`} x2="0" y2="1">
          <stop stopColor={scene.sky[0]} />
          <stop offset="0.85" stopColor={scene.sky[1]} />
        </linearGradient>
        <radialGradient id={`${id}-light`}>
          <stop stopColor={GAS} stopOpacity="0.5" />
          <stop offset="1" stopColor={GAS} stopOpacity="0" />
        </radialGradient>
        <pattern id={`${id}-hatch`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(48)">
          <path d="M0 0v7" stroke="#000" strokeWidth="2.4" />
        </pattern>
        <radialGradient id={`${id}-fall`} gradientUnits="userSpaceOnUse" cx={scene.light[0]} cy={scene.light[1]} r="430">
          <stop offset="0.42" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.5" />
        </radialGradient>
        <mask id={`${id}-shade`} maskUnits="userSpaceOnUse" x="-1200" y="-200" width="2800" height="920">
          <path d="M-1200-200H1600V720H-1200Z" fill={`url(#${id}-fall)`} />
        </mask>
      </defs>
      <path d="M-1200-200H1600V720H-1200Z" fill={`url(#${id}-sky)`} />
      <circle cx={scene.light[0]} cy={scene.light[1]} r="230" fill={`url(#${id}-light)`} />
      {/* Pen strokes where the light falls off */}
      <path d="M-1200-200H1600V720H-1200Z" fill={`url(#${id}-hatch)`} mask={`url(#${id}-shade)`} />
      {scene.draw}
    </svg>
  )
}
