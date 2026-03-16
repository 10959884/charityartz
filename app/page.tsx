import type { Metadata } from "next"
import { Hero } from "@/components/hero"
import { Portfolio } from "@/components/portfolio"
import { Services } from "@/components/services"
import { Products } from "@/components/products"

export const metadata: Metadata = {
  title: "Interior Decoration Ghana | Painting Services Accra | CharityArtz deco",
  description: "CharityArtz deco: Interior decoration Ghana & painting services in Accra. POP ceiling installers, plaster board, kitchen tops, acoustic ceilings, electrical installations. Quality work at competitive prices.",
  openGraph: {
    title: "Interior Decoration Ghana | Painting Services Accra | CharityArtz deco",
    description: "Professional interior decoration, painting, and POP ceiling installation services across Ghana. Serving Accra and beyond.",
    type: "website",
  },
}

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Products />
      <Portfolio />
    </>
  )
}
