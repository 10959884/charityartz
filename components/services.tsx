"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { Paintbrush, Home, Layers, Hammer, Ruler, Palette, Grid3X3, Zap } from "lucide-react"

const services = [
  {
    title: "Interior & Exterior Decoration",
    description: "Complete transformation of your living and working spaces with a modern, elegant touch.",
    icon: Home,
  },
  {
    title: "Professional Painting",
    description: "Expert painting services for walls, ceilings, and all surfaces using premium materials.",
    icon: Paintbrush,
  },
  {
    title: "P.O.P / Plaster Board Ceiling",
    description: "Stylish and durable ceiling designs to enhance the aesthetics of any room.",
    icon: Layers,
  },
  {
    title: "Counter & Kitchen Tops",
    description: "Durable, elegant, and functional surfaces for kitchens, counters, and workspaces.",
    icon: Grid3X3,
  },
  {
    title: "Stair Decoration",
    description: "Enhancing staircases with custom finishes and premium materials for a refined look.",
    icon: Ruler,
  },
  {
    title: "Acoustic Ceilings",
    description: "Soundproofing solutions that combine functionality with sleek, modern design.",
    icon: Hammer,
  },
  {
    title: "Skimming & Finishing",
    description: "Smooth wall and ceiling finishes for a flawless, professional appearance.",
    icon: Palette,
  },
  {
    title: "Electricals",
    description: "Professional electrical installations and solutions for residential and commercial spaces.",
    icon: Zap,
  },
]

export function Services() {
  const { theme } = useTheme()
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    setIsDark(theme === "dark")
  }, [theme])

  return (
    <section id="services" className="py-28 text-white" style={{ background: isDark ? "#171717" : "linear-gradient(to right, #29323c, #485563)" }}>
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-20 text-center tracking-tight">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-3xl p-10 cursor-pointer
                         transition-transform duration-500 transform hover:scale-105
                         bg-gradient-to-br from-neutral-800 via-neutral-700 to-neutral-800
                         border border-neutral-700 shadow-xl hover:shadow-2xl"
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500 opacity-20 rounded-full blur-3xl"></div>
              <service.icon className="w-16 h-16 mb-6 text-blue-400 relative z-10" />
              <h3 className="text-2xl font-semibold mb-4 relative z-10">{service.title}</h3>
              <p className="text-neutral-300 leading-relaxed relative z-10">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
