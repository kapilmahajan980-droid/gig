"use client"

import { useState } from "react"
import Header from "@/components/header"
import ProfileCard from "@/components/profile-card"
import NavigationButtons from "@/components/navigation-buttons"
import MobileMenu from "@/components/mobile-menu"
import Footer from "@/components/footer"

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <main className="min-h-screen bg-[#f5f3f0]">
      <Header onMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)} />

      {/* Mobile Menu */}
      {mobileMenuOpen && <MobileMenu onClose={() => setMobileMenuOpen(false)} />}

      <section className="px-4 py-6 md:px-8 md:py-12" aria-label="Professional Profile">
        <ProfileCard />
      </section>

      <section className="px-4 pb-8 md:px-8 md:pb-12" aria-label="Portfolio Links">
        <h2 className="sr-only">Portfolio Navigation Links</h2>
        <NavigationButtons />
      </section>

      <Footer />
    </main>
  )
}
