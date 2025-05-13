import { SimpleContactForm } from "@/components/simple-contact-form"

export function ContactSection() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-muted/50">
      <div className="container px-4">
        <div className="max-w-3xl mx-auto backdrop-blur-md bg-background/60 border rounded-xl shadow-lg p-8">
          {/* Removed duplicate heading and description */}
          <SimpleContactForm />
        </div>
      </div>
    </section>
  )
}
