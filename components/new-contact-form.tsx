"use client"

import { useState } from "react"
import { submitContactForm } from "@/app/actions/contact-submit"

export function NewContactForm() {
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(formData: FormData) {
    // Reset any previous errors
    setError(null)

    // The server action will handle the redirect on success
    const result = await submitContactForm(formData)

    // If we get here, there was an error (otherwise we would have redirected)
    if (result && !result.success) {
      setError(result.message)
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 md:p-8">
      <h2 className="text-2xl font-bold mb-6">Schedule a Consultation</h2>

      {error && (
        <div className="mb-6 p-4 rounded-md bg-red-50 text-red-800 dark:bg-red-900/20 dark:text-red-400">{error}</div>
      )}

      <form action={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label htmlFor="name" className="block text-sm font-medium">
            Name <span className="text-red-500">*</span>
          </label>
          <input
            id="name"
            name="name"
            required
            className="w-full px-4 py-2 border rounded-md"
            placeholder="Your name"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="block text-sm font-medium">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full px-4 py-2 border rounded-md"
            placeholder="Your email"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="service" className="block text-sm font-medium">
            Service of Interest <span className="text-red-500">*</span>
          </label>
          <select id="service" name="service" required className="w-full px-4 py-2 border rounded-md">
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
          <label htmlFor="message" className="block text-sm font-medium">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            className="w-full px-4 py-2 border rounded-md"
            placeholder="Tell us about your needs"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md"
        >
          Schedule Consultation
        </button>
      </form>
    </div>
  )
}
