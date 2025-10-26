import { Facebook, Instagram, Twitter, Github, Dribbble } from "lucide-react"

export default function Footer() {
  const socialLinks = [
    { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
    { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
    { icon: Github, href: "https://github.com", label: "GitHub" },
    { icon: Dribbble, href: "https://dribbble.com", label: "Dribbble" },
  ]

  const navLinks = [
    { label: "About Us", href: "#about" },
    { label: "Contact Us", href: "#contact" },
    { label: "Our Policies", href: "#policies" },
    { label: "Our Services", href: "#services" },
  ]

  return (
    <footer className="bg-black rounded-3xl mx-4 md:mx-8 mb-8 md:mb-12 px-6 md:px-12 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        {/* Left Section - Branding and Social Icons */}
        <div className="flex flex-col gap-4">
          <h3 className="text-2xl md:text-3xl font-bold text-[#4a90e2]">Portfolio-Kapil</h3>
          <div className="flex gap-4">
            {socialLinks.map((social) => {
              const Icon = social.icon
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-white hover:text-[#4a90e2] transition-colors"
                >
                  <Icon size={24} />
                </a>
              )
            })}
          </div>
        </div>

        {/* Right Section - Navigation Links */}
        <nav className="flex flex-col md:flex-row gap-6 md:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-white text-lg font-semibold hover:text-[#4a90e2] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
