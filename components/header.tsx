"use client"

import { TransitionLink } from "./transition-link"
import { motion } from "framer-motion"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { useRef, useState, useEffect } from "react"
import { Menu, X, Moon, Sun } from "lucide-react"
import Image from "next/image"
import { useTheme } from "next-themes"

export function Header() {
  const headerRef = useRef(null)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const [isDark, setIsDark] = useState(true)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    setIsDark(theme === "dark")
  }, [theme])

  useGSAP(() => {
    gsap.from(headerRef.current, {
      y: -100,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      delay: 2,
    })
  }, [])

  return (
    <motion.header ref={headerRef} className="absolute top-0 left-0 right-0 z-50 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <TransitionLink href="/" className="flex items-center gap-2">
          <div className="relative w-40 h-16 md:w-52 md:h-20">
            <Image src={isDark ? "/images/navbar-logo.png" : "/images/navbar-logo-light.png"} alt="CharityArtz deco" fill className="object-contain" priority />
          </div>
        </TransitionLink>

        <nav className="hidden md:flex items-center gap-6 text-white dark:text-white">
          <TransitionLink href="/#services" className="dark:text-white text-black hover:text-neutral-300 dark:hover:text-neutral-300 transition-colors">
            Services
          </TransitionLink>
          <TransitionLink href="/#products" className="dark:text-white text-black hover:text-neutral-300 dark:hover:text-neutral-300 transition-colors">
            Products
          </TransitionLink>
          <TransitionLink href="/#portfolio" className="dark:text-white text-black hover:text-neutral-300 dark:hover:text-neutral-300 transition-colors">
            Portfolio
          </TransitionLink>
          <TransitionLink href="/booking" className="dark:text-white text-black hover:text-neutral-300 dark:hover:text-neutral-300 transition-colors">
            Booking
          </TransitionLink>
          {isMounted && (
            <button
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className="ml-4 p-2 rounded-full bg-gray-300 dark:bg-white/10 hover:bg-gray-400 dark:hover:bg-white/20 transition-colors text-gray-700 dark:text-white"
              aria-label="Toggle dark mode"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          )}
        </nav>

        <div className="flex items-center gap-4">
          {isMounted && (
            <button
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className="md:hidden p-2 rounded-full bg-gray-300 dark:bg-white/10 hover:bg-gray-400 dark:hover:bg-white/20 transition-colors text-gray-700 dark:text-white"
              aria-label="Toggle dark mode"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          )}
          <button
            className="md:hidden dark:text-white text-black z-50"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden absolute top-full left-0 right-0 backdrop-blur-lg"
          style={{ background: isDark ? "rgba(0, 0, 0, 0.95)" : "white", borderTop: isDark ? "1px solid rgba(255, 255, 255, 0.1)" : "1px solid rgba(0, 0, 0, 0.1)" }}
        >
          <nav className="container mx-auto flex flex-col items-center gap-4 py-6 text-white dark:text-white">
            <TransitionLink
              href="/#services"
              className="dark:text-white text-black hover:text-neutral-300 dark:hover:text-neutral-300 transition-colors text-lg"
              onClick={() => setIsMenuOpen(false)}
            >
              Services
            </TransitionLink>
            <TransitionLink
              href="/#products"
              className="dark:text-white text-black hover:text-neutral-300 dark:hover:text-neutral-300 transition-colors text-lg"
              onClick={() => setIsMenuOpen(false)}
            >
              Products
            </TransitionLink>
            <TransitionLink
              href="/#portfolio"
              className="dark:text-white text-black hover:text-neutral-300 dark:hover:text-neutral-300 transition-colors text-lg"
              onClick={() => setIsMenuOpen(false)}
            >
              Portfolio
            </TransitionLink>
            <TransitionLink
              href="/booking"
              className="dark:text-white text-black hover:text-neutral-300 dark:hover:text-neutral-300 transition-colors text-lg"
              onClick={() => setIsMenuOpen(false)}
            >
              Booking
            </TransitionLink>
            <TransitionLink href="/contact" onClick={() => setIsMenuOpen(false)}>
              <motion.button
                className="font-semibold py-2 px-5 rounded-full mt-2"
                style={{ backgroundColor: isDark ? "white" : "black", color: isDark ? "black" : "white" }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Contact Us
              </motion.button>
            </TransitionLink>
          </nav>
        </motion.div>
      )}
    </motion.header>
  )
}
