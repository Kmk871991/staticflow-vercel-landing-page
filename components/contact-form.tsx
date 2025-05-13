"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { submitContactFormToSupabase } from "@/app/actions/supabase-contact"

export function ContactForm() {
  const [formState, setFormState] = useState<{
    success?: boolean
    message?: string
    isSubmitting: boolean
  }>({
    isSubmitting: false,
  })

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormState({ isSubmitting: true })

    const formData = new FormData(event.currentTarget)

    try {
      // This will either redirect to thank you page or return an error
      const result = await submitContactFormToSupabase(formData)

      // If we get here, it means there was an error (no redirect happened)
      setFormState({
        success: result.success,
        message: result.message,
        isSubmitting: false,
      })
    } catch (error) {
      setFormState({
        success: false,
        message: "An error occurred while submitting your request. Please try again later.",
        isSubmitting: false,
      })
    }
  }

  return (
    <Card className="border-0 shadow-lg">
      <CardContent className="p-6">
        <h3 className="text-xl font-bold mb-4">Schedule a Consultation</h3>

        {formState.message && (
          <div
            className={`mb-4 p-3 rounded-md text-sm ${
              formState.success
                ? "bg-green-50 text-green-800 dark:bg-green-900/20 dark:text-green-400"
                : "bg-red-50 text-red-800 dark:bg-red-900/20 dark:text-red-400"
            }`}
          >
            {formState.message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              id="name"
              name="name"
              required
              className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="Your name"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="Your email"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="service" className="text-sm font-medium">
              Service of Interest <span className="text-red-500">*</span>
            </label>
            <select
              id="service"
              name="service"
              required
              className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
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

          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-medium">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="Briefly describe your needs"
            />
          </div>

          <Button type="submit" className="w-full" disabled={formState.isSubmitting}>
            {formState.isSubmitting ? "Submitting..." : "Schedule Consultation"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
