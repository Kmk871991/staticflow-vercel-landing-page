import { SimpleContactForm } from "@/components/simple-contact-form"

export default function TestFormPage() {
  return (
    <div className="container py-12">
      <h1 className="text-2xl font-bold mb-6">Test Contact Form</h1>
      <p className="mb-6">This page is for testing the contact form functionality.</p>

      <div className="max-w-lg mx-auto">
        <SimpleContactForm />
      </div>
    </div>
  )
}
