"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"

export function SimpleTestForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      const formData = new FormData(e.currentTarget)

      const response = await fetch("/api/submit-contact", {
        method: "POST",
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Failed to submit form")
      }

      // If successful, redirect to thank you page
      router.push("/thank-you")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong")
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="shadow-lg">
      <CardContent className="p-6">
        <h2 className="text-2xl font-bold mb-4">Ready to Transform Your Financial Future?</h2>
        <p className="text-muted-foreground mb-6">
          Schedule a consultation with our expert team to discuss your specific needs and how we can help you achieve
          your financial goals.
        </p>

        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400 rounded-md">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-1">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              className="w-full p-2 border rounded-md bg-gray-100 dark:bg-gray-100 text-gray-900"
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="w-full p-2 border rounded-md bg-gray-100 dark:bg-gray-100 text-gray-900"
              placeholder="Your email"
            />
          </div>

          <div>
            <label htmlFor="service" className="block text-sm font-medium mb-1">
              Service of Interest <span className="text-red-500">*</span>
            </label>
            <select
              id="service"
              name="service"
              required
              className="w-full p-2 border rounded-md bg-gray-100 dark:bg-gray-100 text-gray-900"
            >
              <option value="">Select a service</option>
              <option value="fundraising">Fundraising Services</option>
              <option value="cfo">Virtual CFO Services</option>
              <option value="fund-accounting">Fund Accounting & Compliance</option>
              <option value="ma">Mergers & Acquisitions</option>
              <option value="fund-setup">Fund Setup & Administration</option>
              <option value="trust">Private Trust Management</option>
              <option value="other">Other Services</option>
            </select>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium mb-1">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              className="w-full p-2 border rounded-md bg-gray-100 dark:bg-gray-100 text-gray-900"
              placeholder="Tell us about your needs"
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md disabled:opacity-50"
          >
            {isSubmitting ? "Submitting..." : "Schedule Consultation"}
          </button>
        </form>
      </CardContent>
    </Card>
  )
}
