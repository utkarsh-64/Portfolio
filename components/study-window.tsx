/**
 * The window of the study at 221B, seen from inside. The camera draws back through it as the reader
 * leaves the opening scene. Everything inside the opening stays clear; around it the room is dark.
 */
export default function StudyWindow() {
  return (
    <div className="study" aria-hidden="true">
      <div className="study-frame">
        <div className="study-lattice">
          {[25, 50, 75].map((left) => (
            <span key={left} style={{ left: `${left}%` }} />
          ))}
        </div>
      </div>
      <div className="study-curtain left-0" />
      <div className="study-curtain right-0 -scale-x-100" />
      <div className="study-sill">
        <svg viewBox="0 0 420 120" className="study-things">
          <defs>
            <radialGradient id="candle-light">
              <stop stopColor="#f5c65d" stopOpacity="0.55" />
              <stop offset="1" stopColor="#f5c65d" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="24" r="58" fill="url(#candle-light)" className="flicker" />
          {/* Candle */}
          <path d="M36 118c0-7 10-9 24-9s24 2 24 9Z" fill="#8a6420" />
          <path d="M51 46h18v64H51Z" fill="#e3d6b4" />
          <path d="M63 46h6v64h-6Z" fill="#a99a73" />
          <path d="M60 14c8 11 9 17 9 22a9 9 0 0 1-18 0c0-6 5-11 9-22Z" fill="#ffd36e" className="flicker" />
          {/* Books */}
          <path d="M150 98h150v20H150Z" fill="#5c1c1a" />
          <path d="M162 80h128v18H162Z" fill="#1f4a3c" />
          <path d="M156 64h118v16H156Z" fill="#6b4a22" />
          <path d="M150 110h150v8H150ZM162 91h128v7H162ZM156 73h118v7H156Z" fill="#000" fillOpacity="0.3" />
          <path d="M170 98v20M178 98v20M272 80v18M264 80v18M174 64v16" stroke="#c59a47" strokeWidth="2.5" />
          {/* Pipe, resting on them */}
          <path d="M176 58c34 8 58 6 78-4l3-22h26c2 24-6 36-24 36-30 0-60-2-84-6Z" fill="#3a2013" />
          <path d="M255 34h27c1 8 0 16-3 21-6 6-16 6-23 1Z" fill="#6b3a1d" />
          {/* Magnifying glass */}
          <ellipse cx="350" cy="106" rx="34" ry="10" fill="#9fb6a5" fillOpacity="0.35" stroke="#8a6420" strokeWidth="5" />
          <path d="M382 110l34 6" stroke="#3a2013" strokeWidth="8" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  )
}
