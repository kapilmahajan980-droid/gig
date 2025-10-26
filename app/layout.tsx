import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Kapil Mahajan - DevOps Engineer & Full Stack Developer Portfolio",
  description:
    "Explore the portfolio of Kapil Mahajan, a DevOps Engineer and Computer Engineer from Pune. View projects, resume, and connect on social media.",
  keywords: ["DevOps Engineer", "Portfolio", "Kapil Mahajan", "Computer Engineer", "Full Stack Developer", "Pune"],
  authors: [{ name: "Kapil Mahajan", url: "https://kapilmahajan.com" }],
  creator: "Kapil Mahajan",
  publisher: "Kapil Mahajan",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kapilmahajan.com",
    siteName: "Kapil Mahajan Portfolio",
    title: "Kapil Mahajan - DevOps Engineer & Full Stack Developer",
    description:
      "Professional portfolio showcasing projects, skills, and experience in DevOps and software development.",
    images: [
      {
        url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/myphoto-1HbHZUmiMbeTHrn0xhzJ3yXVlSilxS.png",
        width: 1200,
        height: 630,
        alt: "Kapil Mahajan - DevOps Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kapil Mahajan - DevOps Engineer Portfolio",
    description: "Professional portfolio of Kapil Mahajan, DevOps Engineer and Full Stack Developer",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/myphoto-1HbHZUmiMbeTHrn0xhzJ3yXVlSilxS.png"],
  },
  viewport: "width=device-width, initial-scale=1",
  alternates: {
    canonical: "https://kapilmahajan.com",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Kapil Mahajan",
              url: "https://kapilmahajan.com",
              image:
                "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/myphoto-1HbHZUmiMbeTHrn0xhzJ3yXVlSilxS.png",
              jobTitle: "DevOps Engineer",
              worksFor: {
                "@type": "Organization",
                name: "Accenture",
              },
              sameAs: ["https://github.com", "https://instagram.com", "https://twitter.com", "https://leetcode.com"],
              email: "kapilmahajan3003@gmail.com",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Pune",
                addressRegion: "Maharashtra",
                addressCountry: "IN",
              },
            }),
          }}
        />
      </head>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
