"use client"
import { Phone, Mail } from "lucide-react"

export function BookingClient() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-24 pb-12">
      <div className="container mx-auto px-4 max-w-2xl text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-4">Book a Consultation</h1>
        <p className="text-lg text-black dark:text-neutral-300 mb-12">
          Schedule a time to discuss your art and decoration needs with CharityArtz deco.
        </p>

        <div className="bg-[#1a1a1a] p-8 rounded-lg border border-neutral-800">
          <h2 className="text-2xl font-bold mb-6">Contact us directly to book</h2>
          <p className="text-neutral-300 mb-8">
            To ensure we provide the best service for your specific needs, please contact us directly via phone or email
            to schedule your consultation.
          </p>

          <div className="space-y-6">
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-neutral-800 rounded-full flex items-center justify-center mb-2">
                <Phone className="w-6 h-6 text-blue-500" />
              </div>
              <h3 className="text-xl font-bold">Call Us</h3>
              <div className="text-neutral-400 space-y-1">
                <p>024 032 4224</p>
                <p>050 204 4185</p>
                <p>026 767 4146</p>
                <p>020 942 4749</p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-2 pt-4 border-t border-neutral-800">
              <div className="w-12 h-12 bg-neutral-800 rounded-full flex items-center justify-center mb-2">
                <Mail className="w-6 h-6 text-blue-500" />
              </div>
              <h3 className="text-xl font-bold">Email Us</h3>
              <p className="text-neutral-400">charityartz@hotmail.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
