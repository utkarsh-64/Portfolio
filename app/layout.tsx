import type { Metadata, Viewport } from "next"
import { IM_Fell_English, Libre_Caslon_Text, Pirata_One, Special_Elite } from "next/font/google"
import "./globals.css"
import { MotionNote } from "@/components/motion-choice"
import { Toaster } from "@/components/ui/toaster"

const display = IM_Fell_English({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-display" })
const body = Libre_Caslon_Text({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-body" })
const type = Special_Elite({ subsets: ["latin"], weight: "400", variable: "--font-type" })
const masthead = Pirata_One({ subsets: ["latin"], weight: "400", variable: "--font-masthead" })

export const metadata: Metadata = {
  title: "Utkarsh Lakhani – Data Science & AI/ML",
  description:
    "The case file of Utkarsh Lakhani, a data science and AI/ML student in Pune, India. Projects, experience and writings.",
}

export const viewport: Viewport = {
  themeColor: "#0c1618",
}

// Runs before first paint: skips the line-up for returning visitors (this tab) and for deep links,
// and recalls whether the visitor wants animations although their device reduces motion
const skipGate = `try{if(sessionStorage.getItem("entered")||location.hash.length>1)document.documentElement.dataset.entered="";const m=localStorage.getItem("motion");if(m)document.documentElement.dataset.motion=m}catch{}`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`dark ${display.variable} ${body.variable} ${type.variable} ${masthead.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: skipGate }} />
        <noscript>
          <style>{`.suspect-gate,.redaction{display:none!important}`}</style>
        </noscript>
      </head>
      <body>
        {children}
        <MotionNote />
        <Toaster />
      </body>
    </html>
  )
}
