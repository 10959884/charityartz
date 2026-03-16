import type { Metadata } from "next"
import { BookingClient } from "./booking-client"

export const metadata: Metadata = {
  title: "Book Consultation | Interior Decoration Ghana | CharityArtz deco Accra",
  description: "Book a consultation with CharityArtz deco in Accra, Ghana. Discuss your interior decoration, painting, POP ceiling installation, and design needs.",
}

export default function BookingPage() {
  return <BookingClient />
}
