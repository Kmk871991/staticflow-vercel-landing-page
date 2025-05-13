import { NewContactForm } from "@/components/new-contact-form"

export default function TestContactFormPage() {
  return (
    <div className="container py-12">
      <h1 className="text-2xl font-bold mb-6">Test Contact Form</h1>
      <p className="mb-6">This is a test page to verify the contact form functionality.</p>

      <div className="max-w-lg mx-auto">
        <NewContactForm />
      </div>
    </div>
  )
}
