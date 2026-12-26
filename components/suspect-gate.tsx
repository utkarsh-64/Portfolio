"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import { animate } from "framer-motion"
import { Adler, Hound, Moran, Moriarty, PrimeSuspect } from "@/components/portraits"
import { prefersReducedMotion } from "@/lib/motion"
import { cn } from "@/lib/utils"

export const SHOW_LINE_UP = "show-line-up"

const decoys = [
  { name: "Prof. Moriarty", portrait: Moriarty, alibi: "Last seen falling down the Reichenbach Falls. Watertight." },
  { name: "Irene Adler", portrait: Adler, alibi: "Left the country. Outwitted everyone on the way out." },
  { name: "Col. Moran", portrait: Moran, alibi: "In custody since 1894. An air-gun was involved." },
  { name: "The Hound", portrait: Hound, alibi: "Mostly phosphorus. Otherwise a very good boy." },
]

type Phase = "initial" | "open" | "closing" | "closed"

/** Opening line-up. The page itself is always rendered underneath, for search engines and no-JS visitors. */
export default function SuspectGate({ children }: { children: React.ReactNode }) {
  const [phase, setPhase] = useState<Phase>("initial")
  const [eliminated, setEliminated] = useState<string[]>([])
  const gateRef = useRef<HTMLDivElement>(null)
  const primeRef = useRef<HTMLButtonElement>(null)
  const pageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setPhase("entered" in document.documentElement.dataset ? "closed" : "open")

    const show = () => {
      delete document.documentElement.dataset.entered
      window.scrollTo({ top: 0, behavior: "instant" })
      setEliminated([])
      setPhase("open")
    }
    window.addEventListener(SHOW_LINE_UP, show)
    return () => window.removeEventListener(SHOW_LINE_UP, show)
  }, [])

  const locked = phase === "open" || phase === "closing"
  useEffect(() => {
    document.documentElement.style.overflow = locked ? "hidden" : ""
    return () => {
      document.documentElement.style.overflow = ""
    }
  }, [locked])

  useEffect(() => {
    if (phase === "open") gateRef.current?.focus({ preventScroll: true })
  }, [phase])

  const enter = async () => {
    if (phase !== "open") return
    setPhase("closing")
    const gate = gateRef.current
    const prime = primeRef.current
    if (gate && prime && !prefersReducedMotion()) {
      const box = prime.getBoundingClientRect()
      const x = box.left + box.width / 2
      const y = box.top + box.width / 2
      await new Promise((resolve) => setTimeout(resolve, 650)) // let the stamp land
      await animate(0, Math.hypot(window.innerWidth, window.innerHeight), {
        duration: 1.1,
        ease: [0.7, 0, 0.3, 1],
        onUpdate: (r) => {
          gate.style.maskImage = `radial-gradient(circle at ${x}px ${y}px, transparent ${r}px, #000 ${r + 40}px)`
        },
      })
      gate.style.maskImage = ""
    }
    document.documentElement.dataset.entered = ""
    try {
      sessionStorage.setItem("entered", "1")
    } catch {
      // Storage can be blocked; the line-up then simply shows again next time
    }
    setPhase("closed")
    pageRef.current?.focus({ preventScroll: true })
  }

  const trackEyes = (event: React.PointerEvent) => {
    const style = gateRef.current?.style
    style?.setProperty("--ex", String((event.clientX / window.innerWidth) * 2 - 1))
    style?.setProperty("--ey", String((event.clientY / window.innerHeight) * 2 - 1))
  }

  const solved = eliminated.length === decoys.length
  const tile =
    "relative block aspect-square w-full overflow-hidden border-4 border-transparent outline-offset-4 transition duration-300"

  return (
    <>
      <div
        ref={gateRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="line-up-title"
        tabIndex={-1}
        hidden={phase === "closed"}
        onPointerMove={trackEyes}
        onKeyDown={(event) => event.key === "Escape" && enter()}
        className="suspect-gate fixed inset-0 z-[90] overflow-y-auto bg-[#090f11] focus:outline-none"
      >
        <div className="mx-auto flex min-h-full max-w-7xl flex-col items-center justify-center px-5 py-10 text-center">
          <p className="font-type text-sm text-gas sm:text-base">Case No. 64. The line-up</p>
          <h1 id="line-up-title" className="mt-3 text-balance font-display text-4xl leading-tight sm:text-6xl">
            Who is under investigation?
          </h1>

          <ul className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-6 sm:mt-14 sm:gap-x-7">
            <li className="max-lg:basis-full lg:order-3 lg:w-60">
              <button
                ref={primeRef}
                type="button"
                onClick={enter}
                className="group mx-auto block w-[min(62vw,15rem)] lg:w-60"
              >
                <span
                  className={cn(
                    tile,
                    "border-gas/70 group-hover:scale-[1.04] group-hover:border-gas",
                    solved && phase === "open" && "animate-pulse border-gas",
                  )}
                >
                  <PrimeSuspect />
                  {phase === "closing" && (
                    <span className="absolute inset-0 grid place-items-center bg-paper/40">
                      <span className="stamp stamp-in -rotate-12 bg-paper text-xl">Prime suspect</span>
                    </span>
                  )}
                </span>
                <span className="mt-3 block font-display text-2xl text-gas">Utkarsh Lakhani</span>
                <span className="block text-sm text-muted-foreground">Open the case file</span>
              </button>
            </li>

            {decoys.map(({ name, portrait: Portrait, alibi }, index) => {
              const out = eliminated.includes(name)
              return (
                <li key={name} className={cn("w-[40vw] max-w-[11rem] lg:mt-8 lg:w-44", index > 1 && "lg:order-5")}>
                  <button
                    type="button"
                    disabled={out}
                    onClick={() => setEliminated((prev) => [...prev, name])}
                    className="group block w-full"
                  >
                    <span className={cn(tile, "group-enabled:group-hover:scale-[1.04] group-enabled:group-hover:border-foreground")}>
                      <span className={cn("block transition duration-500", out && "opacity-50 grayscale")}>
                        <Portrait />
                      </span>
                      {out && (
                        <span className="absolute inset-0 grid place-items-center">
                          <span className="stamp stamp-in -rotate-12 bg-paper text-sm mix-blend-normal">Eliminated</span>
                        </span>
                      )}
                    </span>
                    <span className={cn("mt-3 block font-display text-lg", out && "line-through opacity-60")}>{name}</span>
                  </button>
                  <p aria-live="polite" className="mt-1 min-h-[3.75rem] text-xs leading-5 text-muted-foreground">
                    {out ? alibi : "Check the alibi"}
                  </p>
                </li>
              )
            })}
          </ul>

          <p aria-live="polite" className="mt-4 min-h-[3.5rem] max-w-xl text-balance font-display text-lg italic text-foreground/85">
            {solved &&
              "“When you have eliminated the impossible, whatever remains, however improbable, must be the truth.”"}
          </p>
        </div>
      </div>

      <div ref={pageRef} tabIndex={-1} inert={locked} className="focus:outline-none">
        {children}
      </div>
    </>
  )
}
