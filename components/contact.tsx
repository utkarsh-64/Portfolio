"use client"

import type React from "react"
import emailjs from "emailjs-com"
import { useState } from "react"
import { Download, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Section } from "@/components/section"
import { useToast } from "@/hooks/use-toast"
import { links } from "@/lib/sections"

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
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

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
        title: "Message sent!",
        description: "Thank you for your message. I'll get back to you soon.",
      })

      setFormData({ name: "", email: "", subject: "", message: "" })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const label = "mb-2 block text-sm font-bold"
  const field = "h-12 focus-visible:border-white focus-visible:ring-1 focus-visible:ring-offset-0"

  return (
    <Section
      id="contact"
      title="Get in touch"
      description="Let's connect and explore opportunities for collaboration, innovation and meaningful conversations about technology and beyond."
    >
      <div className="grid gap-10 pb-6 lg:grid-cols-[2fr_3fr] lg:gap-12">
        <div>
          <ul className="space-y-5">
            {details.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-center gap-4">
                <Icon className="h-5 w-5 shrink-0 text-muted-foreground" />
                <div className="min-w-0">
                  <p className="text-sm text-muted-foreground">{label}</p>
                  {href ? (
                    <a href={href} className="break-words font-medium hover:underline">
                      {value}
                    </a>
                  ) : (
                    <p className="font-medium">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-2">
            {profiles.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-medium transition-colors hover:bg-[#333]"
              >
                <Icon className="h-4 w-4" />
                {label}
              </a>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className={label}>
                Name
              </label>
              <Input
                id="name"
                name="name"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your name"
                className={field}
              />
            </div>
            <div>
              <label htmlFor="email" className={label}>
                Email
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your.email@example.com"
                className={field}
              />
            </div>
          </div>

          <div>
            <label htmlFor="subject" className={label}>
              Subject
            </label>
            <Input
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              placeholder="What's this about?"
              className={field}
            />
          </div>

          <div>
            <label htmlFor="message" className={label}>
              Message
            </label>
            <Textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
              placeholder="Your message..."
              className={`${field} h-auto`}
            />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="h-12 rounded-full px-8 text-base font-bold transition hover:scale-[1.03] hover:bg-primary hover:brightness-110"
          >
            {isSubmitting ? "Sending..." : "Send message"}
          </Button>
        </form>
      </div>
    </Section>
  )
}
