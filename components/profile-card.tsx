"use client"

import Image from "next/image"

export default function ProfileCard() {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm">
      {/* Mobile Layout */}
      <div className="md:hidden">
        <div className="bg-[#3d5a80] aspect-square relative">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/myphoto-1HbHZUmiMbeTHrn0xhzJ3yXVlSilxS.png"
            alt="Dr. Kapil Mahajan - DevOps Engineer and Full Stack Developer"
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="bg-[#2a3f5f] text-white p-4">
          <h1 className="font-bold text-lg mb-4">Dr. Kapil Mahajan</h1>

          {/* Info Badges */}
          <div className="space-y-2 mb-4">
            <div className="flex items-center gap-2">
              <span className="bg-[#1a2a3f] px-2 py-1 rounded text-xs font-semibold">DevOps Engineer</span>
              <span className="text-xs" aria-label="Job title icon">
                📋
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="bg-[#1a2a3f] px-2 py-1 rounded text-xs font-semibold">Computer Engineer - B.Tech</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="bg-[#1a2a3f] px-2 py-1 rounded text-xs font-semibold">Pune, Maharashtra</span>
              <span className="text-xs" aria-label="Location icon">
                📍
              </span>
            </div>
          </div>

          {/* Experience Badge */}
          <div className="bg-[#f5f3f0] text-gray-900 px-3 py-2 rounded mb-4 flex items-center justify-between">
            <span className="font-bold text-xs">Experience: Accenture</span>
            <span className="text-purple-600 text-lg" aria-label="Experience indicator">
              ▶
            </span>
          </div>

          {/* Bio */}
          <div className="text-xs leading-relaxed border-t border-gray-600 pt-3">
            <p>Hello! I'm Kapil Mahajan, a Creator & building @college_wishlist</p>
            <p className="mt-2">
              Currently creating content on coding. You can reach me out at:{" "}
              <a href="mailto:kapilmahajan3003@gmail.com" className="underline hover:text-gray-300">
                kapilmahajan3003@gmail.com
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Desktop Layout */}
      <div className="hidden md:block bg-[#f5f3f0] p-8">
        <div className="grid grid-cols-3 gap-6">
          {/* Profile Image Section */}
          <div className="col-span-1">
            <div className="bg-[#3d5a80] aspect-square relative rounded overflow-hidden">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/myphoto-1HbHZUmiMbeTHrn0xhzJ3yXVlSilxS.png"
                alt="Dr. Kapil Mahajan - DevOps Engineer and Full Stack Developer"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="bg-[#2a3f5f] text-white text-center py-3 mt-2 rounded">
              <p className="font-bold">Dr. Kapil Mahajan</p>
            </div>
          </div>

          {/* Info Cards Section */}
          <div className="col-span-2 space-y-3">
            {/* Row 1 */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-[#2a3f5f] text-white p-3 rounded text-sm">
                <p className="font-bold">DevOps Engineer</p>
                <span className="text-xs" aria-label="Job title">
                  📋
                </span>
              </div>
              <div className="bg-[#2a3f5f] text-white p-3 rounded text-sm">
                <p className="font-bold">UID: 178327343</p>
                <span className="text-xs" aria-label="User ID">
                  📋
                </span>
              </div>
              <div className="bg-[#f5f3f0] p-3 rounded text-sm flex items-center justify-between border border-gray-300">
                <span className="font-bold">Experience: Accenture</span>
                <span className="text-purple-600 text-xl" aria-label="Experience">
                  ▶
                </span>
              </div>
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-[#2a3f5f] text-white p-3 rounded text-sm">
                <p className="font-bold">Computer Engineer - B.Tech</p>
              </div>
              <div className="bg-[#2a3f5f] text-white p-3 rounded text-sm flex items-center gap-2">
                <span aria-label="Likes">👍</span>
                <span className="font-bold">35</span>
              </div>
              <div className="bg-[#2a3f5f] text-white p-3 rounded text-sm">
                <p className="font-bold" aria-label="5 star rating">
                  ⭐⭐⭐⭐⭐
                </p>
              </div>
            </div>

            {/* Row 3 */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-[#2a3f5f] text-white p-3 rounded text-sm">
                <p className="font-bold">Pune, Maharashtra</p>
                <span className="text-xs" aria-label="Location">
                  📍
                </span>
              </div>
              <div className="bg-[#2a3f5f] text-white p-3 rounded text-sm">
                <p className="font-bold">Student Lv.</p>
              </div>
              <div className="bg-[#2a3f5f] text-white p-3 rounded text-sm">
                <p className="font-bold">UID: 178327343</p>
              </div>
            </div>

            {/* Bio Section */}
            <div className="bg-[#2a3f5f] text-white p-4 rounded text-sm leading-relaxed">
              <p>Hello! I'm Kapil Mahajan, a Creator & building @college_wishlist</p>
              <p className="mt-2">
                Currently creating content on coding. You can reach me out at:{" "}
                <a href="mailto:kapilmahajan3003@gmail.com" className="underline hover:text-gray-300">
                  kapilmahajan3003@gmail.com
                </a>
              </p>
            </div>

            {/* Contact Button */}
            <a
              href="mailto:kapilmahajan3003@gmail.com"
              className="block text-center bg-[#5a8a6f] text-white py-3 rounded font-bold hover:bg-[#4a7a5f] transition"
            >
              Contact us
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
