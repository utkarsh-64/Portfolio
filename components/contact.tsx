"use client"

import type React from "react"
import emailjs from "emailjs-com"
import { useState } from "react"
import { motion } from "framer-motion"
import { Download, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react"
import { MotionSwitch } from "@/components/motion-choice"
import { useToast } from "@/hooks/use-toast"
import { links } from "@/lib/site"

const details = [
  { icon: Mail, label: "Email", value: "utkarshlj264@gmail.com", href: "mailto:utkarshlj264@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91-9998908345", href: "tel:+919998908345" },
  { icon: MapPin, label: "Location", value: "Pune, India" },
]

const profiles = [
  { icon: Github, label: "GitHub", href: links.github },
  { icon: Linkedin, label: "LinkedIn", href: links.linkedin },
  { icon: Download, label: "Resume", href: links.resume },
]

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [sent, setSent] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSent(false)

    try {
      await emailjs.send(
        "service_9t77ts5", // from EmailJS
        "template_lhmzha8", // from EmailJS
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        "L9iFinflufrOOPMEv" // public key
      )

      toast({
        title: "Telegram sent",
        description: "Thank you for your message. I'll get back to you soon.",
      })

      setSent(true)
      setFormData({ name: "", email: "", subject: "", message: "" })
    } catch (error) {
      toast({
        title: "The wire is down",
        description: "Your message was not sent. Please try again, or use email instead.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const field = (name: keyof typeof formData, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={name} className="font-bold">
        {label}
      </label>
      <input
        id={name}
        name={name}
        value={formData[name]}
        onChange={handleChange}
        required
        className="telegram-field"
        {...props}
      />
    </div>
  )

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative pb-10 pt-20 sm:pt-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <div>
          <h2 id="contact-title" className="text-balance font-display text-[clamp(2.6rem,6vw,4.75rem)] leading-[1.02]">
            Contact by telegram
          </h2>
          <p className="mt-5 max-w-md text-lg text-foreground/85">
            Bring a problem. Collaboration, innovation and good conversations about technology are all welcome.
          </p>
          <ul className="mt-9 space-y-5">
            {details.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-center gap-4">
                <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-gas" />
                <span className="sr-only">{label}: </span>
                {href ? (
                  <a href={href} className="min-w-0 break-words text-lg hover:text-gas">
                    {value}
                  </a>
                ) : (
                  <span className="text-lg">{value}</span>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3">
            {profiles.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 py-1 font-bold underline decoration-1 underline-offset-8 transition-colors hover:text-gas"
              >
                <Icon aria-hidden="true" className="h-4 w-4" />
                {label}
              </a>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ x: 90, rotate: 6 }}
          whileInView={{ x: 0, rotate: 0.8 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ type: "spring", stiffness: 70, damping: 15 }}
          className="paper on-paper relative p-6 sm:p-10"
        >
          <div className="flex items-end justify-between gap-4 border-b-4 border-double border-ink pb-4">
            <p className="font-display text-2xl leading-none sm:text-3xl">Post Office Telegraphs</p>
            <p className="font-type text-sm">No. 64</p>
          </div>
          <form onSubmit={handleSubmit} className="mt-7 space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              {field("name", "Name", { autoComplete: "name", placeholder: "Your name" })}
              {field("email", "Email", { type: "email", autoComplete: "email", placeholder: "you@example.com" })}
            </div>
            {field("subject", "Subject", { placeholder: "The matter in hand" })}
            <div>
              <label htmlFor="message" className="font-bold">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Come at once if convenient. If inconvenient, come all the same."
                className="telegram-field resize-y leading-relaxed"
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-blood px-8 py-3.5 font-bold text-paper transition-colors hover:bg-ink disabled:opacity-60"
            >
              {isSubmitting ? "Sending..." : "Send telegram"}
            </button>
          </form>
          {sent && (
            <span aria-hidden="true" className="stamp stamp-in absolute bottom-9 right-8 -rotate-12 text-2xl">
              Dispatched
            </span>
          )}
        </motion.div>
      </div>

      <footer className="mx-auto mt-24 flex max-w-7xl flex-wrap justify-between gap-x-10 gap-y-2 px-4 pt-6 text-sm text-muted-foreground sm:px-6">
        <p>Utkarsh Lakhani, Pune</p>
        <MotionSwitch />
        <p>With thanks to Sir Arthur Conan Doyle</p>
      </footer>
    </section>
  )
}
