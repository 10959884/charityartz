"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { CheckCircle2 } from "lucide-react"

const products = [
  "Paint",
  "P.O.P Centre / 3D Panel",
  "Cornice",
  "Wallpapers",
  "Plaster Board",
  "Tombstone",
  "PVC Floor Tiles",
  "Marble Tiles / Slabs",
]

export function Products() {
  const { theme } = useTheme()
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    setIsDark(theme === "dark")
  }, [theme])

  return (
    <section id="products" className="py-28 text-white" style={{ background: isDark ? "#171717" : "linear-gradient(to right, #29323c, #485563)" }}>
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-16 text-center tracking-tight">Items on Sale</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="relative overflow-hidden flex items-center gap-4 p-6 rounded-2xl 
                         bg-gradient-to-br from-neutral-800 via-neutral-700 to-neutral-800
                         border border-neutral-700 shadow-lg
                         transition-transform duration-500 transform hover:scale-105 hover:shadow-2xl cursor-pointer"
            >
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-blue-500 opacity-20 rounded-full blur-3xl"></div>
              <CheckCircle2 className="w-6 h-6 text-blue-400 relative z-10 flex-shrink-0" />
              <span className="text-lg font-semibold relative z-10">{product}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
