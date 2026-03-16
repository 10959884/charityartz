"use client"

import { Suspense, useRef } from "react"
import { Canvas } from "@react-three/fiber"
import { motion } from "framer-motion"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { Scene } from "@/components/scene"
import { TransitionLink } from "@/components/transition-link"
import { ArrowRight } from "lucide-react"

export function Hero() {
  const container = useRef(null)

  useGSAP(
    () => {
      const tl = gsap.timeline()
      tl.fromTo(
        ".hero-title span.word-wrapper",
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.1, duration: 1, ease: "power3.out" },
      )
        .fromTo(
          ".hero-subtitle",
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
          "-=0.6",
        )
        .fromTo(
          ".hero-button",
          { scale: 0.8, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.8, ease: "elastic.out(1, 0.5)" },
          "-=0.5",
        )
    },
    { scope: container },
  )

  const renderTitle = () => (
    <>
      <span className="word-wrapper inline-block overflow-hidden">
        <span className="inline-flex items-baseline">
          Char
          <span className="relative mx-[0.05em]">
            ı
            <span className="absolute top-[0.15em] left-1/2 -translate-x-1/2 w-[0.12em] h-[0.12em] bg-red-600 rounded-full" />
          </span>
          tyArtz
        </span>
      </span>
      <span className="word-wrapper inline-block overflow-hidden">
        <span className="inline-block text-red-600">&nbsp;deco</span>
      </span>
    </>
  )

  return (
    <div ref={container} className="relative w-full h-screen overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Canvas>
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">
        <h1 className="hero-title font-bold text-5xl md:text-7xl lg:text-8xl mb-6 dark:text-white text-black">{renderTitle()}</h1>
        <motion.p
          className="hero-subtitle text-lg md:text-xl lg:text-2xl max-w-3xl mb-8 text-black dark:text-neutral-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          Stunning designs and arts to elevate your space.
        </motion.p>
        <TransitionLink href="/#portfolio">
          <motion.button
            className="hero-button flex items-center gap-2 bg-blue-500 dark:bg-white text-white dark:text-black font-semibold py-3 px-6 rounded-full transition-transform duration-300 hover:bg-blue-600 dark:hover:bg-neutral-200"
            whileHover={{ scale: 1.05, transition: { type: "spring", stiffness: 300 } }}
            whileTap={{ scale: 0.95 }}
          >
            Explore Our Portfolio <ArrowRight size={20} />
          </motion.button>
        </TransitionLink>
      </div>
    </div>
  )
}
