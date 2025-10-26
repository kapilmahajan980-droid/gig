"use client"
import Link from "next/link"
import type React from "react"

import { Menu, Search } from "lucide-react"
import { useState, useRef, useEffect } from "react"

interface HeaderProps {
  onMenuToggle: () => void
}

export default function Header({ onMenuToggle }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [searchSuggestions, setSearchSuggestions] = useState<string[]>([])
  const [showDropdown, setShowDropdown] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)

  const allItems = [
    "My Projects",
    "Github",
    "Photos",
    "Resume",
    "Website",
    "Portfolio",
    "Instagram",
    "Twitter",
    "Litcode",
  ]

  useEffect(() => {
    if (searchQuery.trim()) {
      const suggestions = allItems.filter((item) => item.toLowerCase().includes(searchQuery.toLowerCase()))
      setSearchSuggestions(suggestions)
      setShowDropdown(true)
    } else {
      setSearchSuggestions([])
      setShowDropdown(false)
    }
  }, [searchQuery])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowDropdown(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleSuggestionClick = (suggestion: string) => {
    setSearchQuery(suggestion)
    setShowDropdown(false)
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      console.log("[v0] Searching for:", searchQuery)
      setShowDropdown(false)
    }
  }

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="px-4 py-4 md:px-8 md:py-6">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-[#3d5a80] rounded flex items-center justify-center">
              <span className="text-white font-bold text-sm md:text-base">KM</span>
            </div>
            <span className="font-bold text-sm md:text-lg text-gray-900">Portfolio-Kapil</span>
          </Link>

          {/* Desktop Search and Navigation */}
          <div className="hidden md:flex items-center gap-6 flex-1 justify-center">
            <div ref={searchRef} className="relative">
              <form onSubmit={handleSearch} className="flex items-center gap-2 bg-[#d4e4f7] rounded-full px-4 py-2">
                <Search className="w-4 h-4 text-gray-600" />
                <input
                  type="text"
                  placeholder="Search Portfolio"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => searchQuery && setShowDropdown(true)}
                  className="bg-transparent text-gray-600 text-sm outline-none w-32"
                />
                <button
                  type="submit"
                  className="bg-white text-gray-600 px-4 py-1 rounded-full text-sm font-medium hover:bg-gray-100 transition"
                >
                  Search
                </button>
              </form>

              {showDropdown && searchSuggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                  {searchSuggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="w-full text-left px-4 py-2 hover:bg-[#f0f4f8] transition text-gray-700 text-sm"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <span className="text-gray-900 font-semibold tracking-widest">HOME</span>
          </div>

          {/* Desktop Contact Button */}
          <Link
            href="#contact"
            className="hidden md:block bg-[#5a8a6f] text-white px-6 py-2 rounded font-semibold hover:bg-[#4a7a5f] transition"
          >
            Contact us
          </Link>

          {/* Mobile Search and Menu */}
          <div className="md:hidden flex items-center gap-3">
            <div ref={searchRef} className="relative flex-1">
              <form onSubmit={handleSearch} className="flex items-center gap-1 bg-[#d4e4f7] rounded-full px-3 py-1">
                <Search className="w-4 h-4 text-gray-600" />
                <input
                  type="text"
                  placeholder="Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => searchQuery && setShowDropdown(true)}
                  className="bg-transparent text-gray-600 text-xs outline-none flex-1"
                />
                <button
                  type="submit"
                  className="bg-white text-gray-600 px-2 py-0.5 rounded-full text-xs font-medium hover:bg-gray-100 transition"
                >
                  Go
                </button>
              </form>

              {showDropdown && searchSuggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                  {searchSuggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="w-full text-left px-3 py-1.5 hover:bg-[#f0f4f8] transition text-gray-700 text-xs"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button onClick={onMenuToggle} className="p-2 hover:bg-gray-100 rounded" aria-label="Toggle menu">
              <Menu className="w-6 h-6 text-gray-900" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
