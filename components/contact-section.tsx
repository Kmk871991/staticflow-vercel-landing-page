import { SimpleTestForm } from "@/components/simple-test-form"

export function ContactSection() {
  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="container px-4 max-w-lg mx-auto">
        <SimpleTestForm />
      </div>
    </section>
  )
}
