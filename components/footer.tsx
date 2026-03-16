"use client"

import { Suspense, useEffect, useState } from "react"
import { Canvas } from "@react-three/fiber"
import { useTheme } from "next-themes"
import { GlowScene } from "./glow-scene"
import { TransitionLink } from "./transition-link"
import { Phone, Mail, Video } from "lucide-react"
import { usePathname } from "next/navigation"

export function Footer() {
  const pathname = usePathname()
  const { theme } = useTheme()
  const [isDark, setIsDark] = useState(true)
  const isLandingPage = pathname === "/"
  const shouldHideDetails = pathname === "/booking" || pathname === "/contact"

  useEffect(() => {
    setIsDark(theme === "dark")
  }, [theme])

  return (
    <footer className="relative text-white pt-28 pb-16 overflow-hidden" style={{ background: isDark ? "#000000" : "linear-gradient(to right, #29323c, #485563)" }}>
      {/* Glow background */}
      <div className="absolute inset-0 z-0 opacity-30">
        <Canvas>
          <Suspense fallback={null}>
            <GlowScene />
          </Suspense>
        </Canvas>
      </div>

      {/* Main footer content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">Ready to transform your space?</h2>
        <p className="text-lg text-neutral-300 mb-10 max-w-xl mx-auto">
          Book a consultation with Charity Artz Deco today and elevate your living or working spaces.
        </p>

        {/* Call to Action */}
        {isLandingPage ? (
          <TransitionLink href="/booking">
            <button className="bg-white text-black font-semibold py-4 px-10 rounded-full text-lg transition-transform transform hover:scale-105 hover:shadow-lg">
              Contact Us
            </button>
          </TransitionLink>
        ) : (
          <a href="https://wa.me/233243607285" target="_blank" rel="noopener noreferrer">
            <button className="bg-white text-black font-semibold py-4 px-10 rounded-full text-lg transition-transform transform hover:scale-105 hover:shadow-lg">
              Contact Us
            </button>
          </a>
        )}

        {/* Footer details */}
        {!shouldHideDetails && (
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 text-left">
            {/* Contact */}
            <div>
              <h3 className="text-xl font-bold mb-4">Contact Us</h3>
              <div className="space-y-3 text-neutral-300">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 mt-1 flex-shrink-0 text-blue-400" />
                  <div className="space-y-1">
                    <p>024 032 4224</p>
                    <p>050 204 4185</p>
                    <p>026 767 4146</p>
                    <p>020 942 4749</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-blue-400 flex-shrink-0" />
                  <p>charityartz@hotmail.com</p>
                </div>
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-xl font-bold mb-4">Services</h3>
              <ul className="space-y-2 text-neutral-300">
                <li>Interior & Exterior Decoration</li>
                <li>Painting & Skimming</li>
                <li>P.O.P & Plaster Board</li>
                <li>Kitchen Tops & Tiling</li>
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h3 className="text-xl font-bold mb-4">Connect</h3>
              <div className="flex gap-4">
                <a
                  href="https://tiktok.com/@charityartz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-neutral-300 hover:text-white transition-colors"
                >
                  <Video className="w-5 h-5" />
                  <span>@charityartz</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Footer bottom */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-neutral-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Charity Artz Deco. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0"></div>
        </div>
      </div>
    </footer>
  )
}
