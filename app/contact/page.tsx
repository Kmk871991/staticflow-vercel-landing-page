"use client"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Mail, Phone, MapPin } from "lucide-react"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"
import { Logo } from "@/components/logo"
import { SimpleContactForm } from "@/components/simple-contact-form"

export default function ContactPage() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Logo />
          <Button variant="outline" size="sm" asChild>
            <Link href="/#home">
              <ChevronLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-28">
        {/* Background Image */}
        <div className="absolute inset-0 bg-[url('/abstract-financial-contact-service.png')] bg-cover bg-center opacity-10 dark:opacity-5"></div>

        {/* Embossed Logo Background Effect */}
        <div className="embossed-logo absolute inset-0 opacity-5 dark:opacity-10"></div>

        {/* Gradient Blur Blobs */}
        <div className="gradient-blob-1"></div>
        <div className="gradient-blob-2"></div>

        <div className="container px-4">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6">Get in Touch</h1>
            <p className="text-lg text-muted-foreground mb-8">
              Schedule a consultation with our expert team to discuss how we can help you achieve your financial goals
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 md:py-24">
        <div className="container px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="md:col-span-1 space-y-6"
            >
              <Card className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Email Us</h3>
                    <p className="text-sm text-muted-foreground mb-2">For general inquiries and information</p>
                    <a href="mailto:info@staticflow.in" className="text-primary hover:underline">
                      info@staticflow.in
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Call Us</h3>
                    <p className="text-sm text-muted-foreground mb-2">Monday to Friday, 9am to 5pm</p>
                    <a href="tel:+1234567890" className="text-primary hover:underline">
                      +1 (234) 567-890
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Visit Us</h3>
                    <p className="text-sm text-muted-foreground mb-2">Our office location</p>
                    <address className="not-italic text-primary">
                      Regd. Office:
                      <br />
                      23, 6th Main Road,
                      <br />
                      Mathikere Extension,
                      <br />
                      Bengaluru-560054
                    </address>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="md:col-span-2"
            >
              <SimpleContactForm />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
