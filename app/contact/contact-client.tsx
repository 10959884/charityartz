"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { Phone, Mail, Video } from "lucide-react"

export function ContactClient() {
  const { theme } = useTheme()
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    setIsDark(theme === "dark")
  }, [theme])

  return (
    <div className="min-h-screen flex items-center justify-center pt-24 pb-12" style={{ background: isDark ? "#000000" : "linear-gradient(to right, #29323c, #485563)" }}>
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 dark:text-white text-white">Contact Charity Artz deco</h1>
          <p className="text-lg dark:text-neutral-300 text-neutral-100">
            Have a question about our art or decoration services? Drop us a line below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div className="text-center">
            <div className="w-12 h-12 bg-neutral-800 dark:bg-neutral-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="w-6 h-6 text-blue-500" />
            </div>
            <h3 className="text-xl font-bold mb-2 dark:text-white text-white">Phone</h3>
            <p className="dark:text-neutral-400 text-neutral-200 text-sm">
              024 032 4224 / 050 204 4185
              <br />
              024 360 7285 / 026 767 4146
              <br />
              020 942 4749
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-neutral-800 dark:bg-neutral-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-6 h-6 text-blue-500" />
            </div>
            <h3 className="text-xl font-bold mb-2 dark:text-white text-white">Email</h3>
            <p className="dark:text-neutral-400 text-neutral-200">charityartz@hotmail.com</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-neutral-800 dark:bg-neutral-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Video className="w-6 h-6 text-blue-500" />
            </div>
            <h3 className="text-xl font-bold mb-2 dark:text-white text-white">TikTok</h3>
            <p className="dark:text-neutral-400 text-neutral-200">@charityartz</p>
          </div>
        </div>
      </div>
    </div>
  )
}
