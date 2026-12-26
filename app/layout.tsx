import type { Metadata, Viewport } from "next"
import { Figtree } from "next/font/google"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" })

export const metadata: Metadata = {
  title: "Utkarsh Lakhani – AI/ML Student",
  description: "Portfolio of Utkarsh Lakhani, an AI/ML student and data science enthusiast based in Pune, India.",
}

export const viewport: Viewport = {
  themeColor: "#000000",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`dark ${figtree.variable}`}>
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  )
}
