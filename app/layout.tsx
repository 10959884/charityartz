import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/header"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { GsapProvider } from "@/components/gsap-provider"
import { TransitionProvider } from "@/components/transition-provider"
import { ThemeProvider } from "@/components/theme-provider"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "CharityArtz deco - Interior Decoration & Painting Services Ghana | Accra",
  description: "Interior decoration Ghana | Painting services Accra | POP ceiling installers. CharityArtz deco provides professional decoration, painting, plaster board, kitchen tops, acoustic ceilings in Ghana.",
  keywords: "interior decoration Ghana, painting services Accra, POP ceiling installers Ghana, interior design Ghana, exterior decoration, plaster board installation",
  authors: [{ name: "CharityArtz deco" }],
  openGraph: {
    title: "CharityArtz deco - Interior Decoration & Painting Services Ghana",
    description: "Professional interior decoration and painting services in Accra, Ghana. POP ceiling installation, plaster board, kitchen tops, acoustic ceilings.",
    url: "https://charityartz.com",
    siteName: "CharityArtz deco",
    images: [
      {
        url: "/images/navbar-logo.png",
        width: 1200,
        height: 630,
        alt: "CharityArtz deco",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CharityArtz deco - Interior Decoration Ghana | Painting Accra",
    description: "Interior decoration and painting services in Ghana. POP ceiling installers, plaster board, kitchen tops. Quality work at competitive prices.",
    images: ["/images/navbar-logo.png"],
  },
  viewport: "width=device-width, initial-scale=1, maximum-scale=5",
  robots: "index, follow",
  canonical: "https://charityartz.com",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="bg-[#0a0a0a] text-white">
        <ThemeProvider>
          <GsapProvider>
            <TransitionProvider>
              <Header />
              <main>{children}</main>
              <LayoutWrapper />
            </TransitionProvider>
          </GsapProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
