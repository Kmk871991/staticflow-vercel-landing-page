import { SimpleContactForm } from "@/components/simple-contact-form"

export function ContactSection() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-muted/50">
      <div className="container px-4">
        <div className="max-w-3xl mx-auto backdrop-blur-md bg-background/60 border rounded-xl shadow-lg p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Financial Future?</h2>
            <p className="text-muted-foreground">
              Schedule a consultation with our expert team to discuss your specific needs and how we can help you
              achieve your financial goals.
            </p>
          </div>
          <SimpleContactForm />
        </div>
      </div>
    </section>
  )
}
