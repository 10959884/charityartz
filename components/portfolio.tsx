"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"

const projects = [
  {
    title: "Modern Living Room",
    description: "Interior decoration for a contemporary home.",
    imgSrc: "/images/modern-living-room.png",
    type: "image",
  },
  {
    title: "Acoustic Ceiling",
    description: "Modern acoustic ceiling installation with integrated LED lighting.",
    imgSrc: "/images/acoustic-ceiling.png",
    type: "image",
  },
  {
    title: "Exterior Painting",
    description: "Professional exterior painting with modern color coordination.",
    imgSrc: "/images/exterior-painting.png",
    type: "image",
  },
  {
    title: "Pergola Construction",
    description: "Custom wooden pergola design and construction.",
    imgSrc: "/images/pergola-construction.png",
    type: "image",
  },
  {
    title: "Cornice",
    description: "Elegant decorative cornice molding with intricate designs.",
    imgSrc: "/images/cornice.jpg",
    type: "image",
  },
]

export function Portfolio() {
  const { theme } = useTheme()
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    setIsDark(theme === "dark")
  }, [theme])

  return (
    <div id="portfolio" className="relative py-20 px-4 sm:px-6 lg:px-8" style={{ background: isDark ? "#000000" : "linear-gradient(to right, #29323c, #485563)" }}>
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">Our Portfolio</h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-white">
          A selection of our finest arts and decoration projects.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <div className="group relative block w-full h-[450px] overflow-hidden rounded-lg shadow-lg">
              {project.type === "video" ? (
                <video
                  src={project.videoSrc}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              ) : (
                <Image
                  src={project.imgSrc || "/placeholder.svg"}
                  fill
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <h3 className="text-2xl font-bold mb-2 text-white">{project.title}</h3>
                <p className="text-neutral-300">{project.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
