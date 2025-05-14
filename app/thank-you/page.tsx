"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronLeft, CheckCircle } from "lucide-react"
import { Logo } from "@/components/logo"

export default function ThankYouPage() {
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

      <main className="container px-4 py-16 md:py-24 flex items-center justify-center min-h-[calc(100vh-4rem)]">
        <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/10 mb-8">
            <CheckCircle className="h-12 w-12 text-primary" />
          </div>

          <h1 className="text-3xl md:text-4xl font-bold mb-6">Thank You for Reaching Out!</h1>

          <p className="text-lg text-muted-foreground mb-8">
            We've received your consultation request and appreciate your interest in StaticFlow's financial services.
            Our team will review your information and contact you shortly to discuss how we can help navigate your
            financial challenges and accelerate your business growth.
          </p>

          <p className="text-muted-foreground mb-12">
            In the meantime, you can explore more about our comprehensive services or browse our resources to learn how
            we can help your business achieve its financial goals.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild>
              <Link href="/#services">Explore Our Services</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/#team">Meet Our Team</Link>
            </Button>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
