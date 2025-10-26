"use client"

import Link from "next/link"
import { X } from "lucide-react"

interface MobileMenuProps {
  onClose: () => void
}

export default function MobileMenu({ onClose }: MobileMenuProps) {
  const menuItems = [
    { label: "My Projects", href: "#projects" },
    { label: "Github", href: "https://github.com" },
    { label: "Photos", href: "#photos" },
    { label: "Resume", href: "#resume" },
    { label: "Website", href: "#website" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Twitter", href: "https://twitter.com" },
    { label: "Litcode", href: "https://leetcode.com" },
  ]

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden">
      <div className="bg-white w-full max-w-sm h-full overflow-y-auto">
        <div className="p-4 flex justify-between items-center border-b">
          <span className="font-bold">Menu</span>
          <button onClick={onClose} className="p-2">
            <X className="w-6 h-6" />
          </button>
        </div>
        <nav className="p-4 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={onClose}
              className="block px-4 py-3 text-gray-900 hover:bg-gray-100 rounded font-medium"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  )
}
