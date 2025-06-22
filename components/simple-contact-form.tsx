"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"

export function SimpleContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)
    setSuccess(false)

    try {
      const formData = new FormData(e.currentTarget)

      // Validate required fields
      const name = formData.get("name") as string
      const email = formData.get("email") as string
      const service = formData.get("service") as string
      const message = formData.get("message") as string

      if (!name?.trim() || !email?.trim() || !service?.trim()) {
        throw new Error("Please fill in all required fields")
      }

      // Basic email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email.trim())) {
        throw new Error("Please enter a valid email address")
      }

      const submissionData = {
        name: name.trim(),
        email: email.trim(),
        service: service.trim(),
        message: message?.trim() || "",
      }

      console.log("Submitting form data:", submissionData)

      // Try Supabase first, then fallback
      let response: Response
      let apiEndpoint = "/api/contact-supabase"

      try {
        console.log("Attempting Supabase submission...")
        response = await fetch(apiEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(submissionData),
        })

        // If Supabase fails, try fallback
        if (!response.ok || response.status >= 500) {
          console.log("Supabase failed, trying fallback...")
          apiEndpoint = "/api/contact-fallback"
          response = await fetch(apiEndpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(submissionData),
          })
        }
      } catch (fetchError) {
        console.log("Primary endpoint failed, trying fallback...")
        apiEndpoint = "/api/contact-fallback"
        response = await fetch(apiEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(submissionData),
        })
      }

      console.log(`Response from ${apiEndpoint}:`, response.status)

      // Check if response is JSON
      const contentType = response.headers.get("content-type")
      if (!contentType || !contentType.includes("application/json")) {
        console.error("Response is not JSON:", contentType)
        const textResponse = await response.text()
        console.error("Response text:", textResponse)
        throw new Error("Server returned an invalid response. Please try again.")
      }

      const data = await response.json()
      console.log("Response data:", data)

      if (!response.ok) {
        throw new Error(data.message || `Server error: ${response.status}`)
      }

      if (!data.success) {
        throw new Error(data.message || "Failed to submit form")
      }

      // Show success message briefly before redirecting
      setSuccess(true)
      setTimeout(() => {
        router.push("/thank-you")
      }, 1500)
    } catch (err) {
      console.error("Form submission error:", err)

      // Handle different types of errors
      if (err instanceof TypeError && err.message.includes("fetch")) {
        setError("Network error. Please check your connection and try again.")
      } else if (err instanceof SyntaxError) {
        setError("Server response error. Please try again.")
      } else {
        setError(err instanceof Error ? err.message : "Something went wrong. Please try again.")
      }

      setIsSubmitting(false)
    }
  }

  if (success) {
    return (
      <div className="backdrop-blur-md bg-background/60 border rounded-xl shadow-lg p-6 md:p-8">
        <div className="text-center">
          <div className="text-green-600 text-lg font-medium mb-2">✓ Success!</div>
          <p className="text-muted-foreground">Your consultation request has been submitted. Redirecting...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="backdrop-blur-md bg-background/60 border rounded-xl shadow-lg p-6 md:p-8">
      <h2 className="text-2xl font-bold mb-4">Ready to Transform Your Financial Future?</h2>
      <p className="text-muted-foreground mb-6">
        Schedule a consultation with our expert team to discuss your specific needs and how we can help you achieve your
        financial goals.
      </p>

      {error && (
        <div className="mb-6 p-4 bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400 rounded-md border border-red-200 dark:border-red-800">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm">{error}</p>
            </div>
          </div>
        </div>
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
            disabled={isSubmitting}
            className="w-full p-3 border border-gray-300 rounded-md bg-white text-gray-900 disabled:opacity-50 focus:ring-2 focus:ring-primary focus:border-primary"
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
            disabled={isSubmitting}
            className="w-full p-3 border border-gray-300 rounded-md bg-white text-gray-900 disabled:opacity-50 focus:ring-2 focus:ring-primary focus:border-primary"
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
            disabled={isSubmitting}
            className="w-full p-3 border border-gray-300 rounded-md bg-white text-gray-900 disabled:opacity-50 focus:ring-2 focus:ring-primary focus:border-primary"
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
            disabled={isSubmitting}
            className="w-full p-3 border border-gray-300 rounded-md bg-white text-gray-900 disabled:opacity-50 focus:ring-2 focus:ring-primary focus:border-primary"
            placeholder="Tell us about your needs"
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 px-4 bg-primary hover:bg-primary/90 text-white font-medium rounded-md disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 shadow-sm"
        >
          {isSubmitting ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Submitting...
            </div>
          ) : (
            "Schedule Consultation"
          )}
        </button>
      </form>
    </div>
  )
}
