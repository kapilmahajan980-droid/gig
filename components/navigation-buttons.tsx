"use client"

import Link from "next/link"
import { Github, Globe, Instagram, Twitter, Code } from "lucide-react"

const buttons = [
  { label: "My Projects", href: "#projects", icon: null, ariaLabel: "View my projects" },
  { label: "Github", href: "https://github.com", icon: Github, ariaLabel: "Visit my GitHub profile" },
  { label: "Photos", href: "#photos", icon: null, ariaLabel: "View my photos" },
  { label: "Resume", href: "#resume", icon: null, ariaLabel: "Download my resume" },
  { label: "Website", href: "#website", icon: Globe, ariaLabel: "Visit my website" },
  { label: "Portfolio", href: "#portfolio", icon: null, ariaLabel: "View my portfolio" },
  { label: "Instagram", href: "https://instagram.com", icon: Instagram, ariaLabel: "Follow me on Instagram" },
  { label: "Twitter", href: "https://twitter.com", icon: Twitter, ariaLabel: "Follow me on Twitter" },
  { label: "Litcode", href: "https://leetcode.com", icon: Code, ariaLabel: "View my LeetCode profile" },
]

export default function NavigationButtons() {
  return (
    <div className="space-y-3 md:space-y-0 md:grid md:grid-cols-3 md:gap-6">
      {buttons.map((button) => (
        <Link
          key={button.label}
          href={button.href}
          aria-label={button.ariaLabel}
          className="flex items-center justify-center gap-2 bg-[#5a8a6f] text-white py-4 px-6 rounded font-bold text-lg md:text-base hover:bg-[#4a7a5f] transition whitespace-nowrap"
        >
          <span className="text-center">{button.label}</span>
          {button.icon && <button.icon className="w-5 h-5 flex-shrink-0" aria-hidden="true" />}
        </Link>
      ))}
    </div>
  )
}
