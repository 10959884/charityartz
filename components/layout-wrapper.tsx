"use client"

import { usePathname } from "next/navigation"
import { Footer } from "./footer"

export function LayoutWrapper() {
  const pathname = usePathname()
  const showFooter = pathname !== "/booking"

  return showFooter ? <Footer /> : null
}
