"use client"

import type React from "react"
import { createContext, useCallback, useContext, useEffect, useState } from "react"
import * as Dialog from "@radix-ui/react-dialog"
import { Check, Search, X } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { links } from "@/lib/site"
import { cn } from "@/lib/utils"

/** Five clues are hidden around the page. Finding them all closes the case. */
const clues = {
  window: { name: "A familiar silhouette", hint: "Someone in the street outside is still awake." },
  pipe: { name: "A clay pipe", hint: "Left on the subject's own dossier." },
  poison: { name: "An unlabelled bottle", hint: "Look closely at the chemistry bench." },
  paw: { name: "The footprint of a gigantic hound", hint: "It walked across the evidence board." },
  advert: { name: "An agony column message", hint: "Always read the small print in the newspaper." },
}
type ClueId = keyof typeof clues
const ids = Object.keys(clues) as ClueId[]

const CluesContext = createContext<{ found: ClueId[]; find: (id: ClueId) => void }>({ found: [], find: () => {} })

export function CluesProvider({ children }: { children: React.ReactNode }) {
  const [found, setFound] = useState<ClueId[]>([])
  const { toast } = useToast()

  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem("clues") ?? "[]")
      setFound(ids.filter((id) => saved.includes(id)))
    } catch {
      // Unreadable or blocked storage: start with no clues found
    }
  }, [])

  const find = useCallback(
    (id: ClueId) => {
      if (found.includes(id)) return
      const next = [...found, id]
      setFound(next)
      try {
        sessionStorage.setItem("clues", JSON.stringify(next))
      } catch {
        // Not saved, but still found for this visit
      }
      toast({ title: `Clue ${next.length} of ${ids.length}: ${clues[id].name}`, description: next.length === ids.length ? "That is all of them. Open your notebook." : "You see and you observe." })
    },
    [found, toast],
  )

  return <CluesContext.Provider value={{ found, find }}>{children}</CluesContext.Provider>
}

/** A hidden, clickable clue. */
export function Clue({
  id,
  className,
  style,
  children,
}: {
  id: ClueId
  className?: string
  style?: React.CSSProperties
  children: React.ReactNode
}) {
  const { found, find } = useContext(CluesContext)
  return (
    <button
      type="button"
      onClick={() => find(id)}
      aria-label={found.includes(id) ? `Clue found: ${clues[id].name}` : "Something odd. Examine it."}
      className={cn("cursor-help", className)}
      style={style}
    >
      {children}
    </button>
  )
}

export function Notebook() {
  const { found } = useContext(CluesContext)
  const solved = found.length === ids.length

  return (
    <Dialog.Root>
      <Dialog.Trigger
        className={cn(
          "flex h-10 items-center gap-2 px-3 font-type text-sm transition-colors hover:text-gas",
          solved && "text-gas",
        )}
      >
        <Search className="h-4 w-4" />
        <span>
          <span className="sr-only sm:not-sr-only">Clues </span>
          {found.length}/{ids.length}
        </span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-black/70 data-[state=open]:animate-in data-[state=open]:fade-in" />
        <Dialog.Content className="paper on-paper fixed left-1/2 top-1/2 z-[71] max-h-[88vh] w-[min(92vw,30rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto p-7 sm:p-9">
          <Dialog.Title className="pr-8 font-display text-3xl">{solved ? "Case closed" : "Your notebook"}</Dialog.Title>
          <Dialog.Description className="mt-2">
            {solved
              ? "Five clues, one conclusion: the suspect finds patterns other people miss. Recommended sentence: immediate employment."
              : "Five clues are hidden on this page. Find them all to close the case."}
          </Dialog.Description>
          <ul className="mt-5 space-y-3">
            {ids.map((id) => {
              const has = found.includes(id)
              return (
                <li key={id} className="flex gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center border border-ink/60">
                    {has && <Check className="h-4 w-4 text-blood" />}
                  </span>
                  <span className={cn(!has && "text-ink/75")}>{has ? clues[id].name : clues[id].hint}</span>
                </li>
              )
            })}
          </ul>
          {solved && (
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Dialog.Close asChild>
                <a href="#contact" className="bg-ink px-5 py-3 font-bold text-paper hover:bg-blood">
                  Send a telegram
                </a>
              </Dialog.Close>
              <a href={links.resume} download className="font-bold underline underline-offset-4 hover:text-blood">
                Take the resume
              </a>
            </div>
          )}
          <Dialog.Close aria-label="Close notebook" className="absolute right-4 top-4 p-2 hover:text-blood">
            <X className="h-5 w-5" />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
