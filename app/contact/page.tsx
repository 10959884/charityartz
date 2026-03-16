import type { Metadata } from "next"
import { ContactClient } from "./contact-client"

export const metadata: Metadata = {
  title: "Contact CharityArtz deco - Interior Decoration & Painting Services Ghana",
  description: "Contact CharityArtz deco for interior decoration, painting services, and POP ceiling installation in Accra, Ghana. Call, email, or reach out via social media.",
}

export default function ContactPage() {
  return <ContactClient />
}
