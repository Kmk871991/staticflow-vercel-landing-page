"use client"

import { useEffect, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { useTheme } from "next-themes"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChevronRight,
  Sun,
  Moon,
  TrendingUp,
  BarChart3,
  PieChart,
  LineChart,
  Users,
  ArrowRight,
  Menu,
  X,
  Network,
} from "lucide-react"
import { Logo } from "@/components/logo"
import TeamSection from "@/components/team-section"
import { TestimonialSlider } from "@/components/testimonial-slider"
import { StickyServicesSection } from "@/components/sticky-services-section"

export default function Home() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0, 0.05], [1, 0])

  // Add this after the useState declarations
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  // Ensure theme toggle only renders client-side
  useEffect(() => {
    setMounted(true)
  }, [])

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header with light blue-gray background */}
      <header className="sticky top-0 z-50 w-full border-b backdrop-blur supports-[backdrop-filter]:bg-[#e6f5ff]/80 dark:supports-[backdrop-filter]:bg-[#0a1a24]/80">
        <div className="container flex h-16 items-center justify-between">
          <Logo />

          <nav className="hidden md:flex items-center gap-6">
            <Link href="#" className="text-sm font-medium transition-colors hover:text-primary">
              Home
            </Link>
            <Link href="#services" className="text-sm font-medium transition-colors hover:text-primary">
              Services
            </Link>
            <Link href="#services" className="text-sm font-medium transition-colors hover:text-primary">
              Virtual CFO
            </Link>
            <Link href="#team" className="text-sm font-medium transition-colors hover:text-primary">
              Team
            </Link>
            <Link href="/about" className="text-sm font-medium transition-colors hover:text-primary">
              About
            </Link>
            <Link href="/contact" className="text-sm font-medium transition-colors hover:text-primary">
              Contact
            </Link>
            {mounted && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>
            )}
          </nav>

          <div className="flex md:hidden items-center gap-4">
            {mounted && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t bg-[#e6f5ff]/90 dark:bg-[#0a1a24]/90"
          >
            <div className="container py-4 flex flex-col space-y-4">
              <Link
                href="#"
                className="text-sm font-medium transition-colors hover:text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="#services"
                className="text-sm font-medium transition-colors hover:text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                Services
              </Link>
              <Link
                href="#services"
                className="text-sm font-medium transition-colors hover:text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                Virtual CFO
              </Link>
              <Link
                href="#team"
                className="text-sm font-medium transition-colors hover:text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                Team
              </Link>
              <Link
                href="/about"
                className="text-sm font-medium transition-colors hover:text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/contact"
                className="text-sm font-medium transition-colors hover:text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </Link>
            </div>
          </motion.div>
        )}
      </header>

      <main>
        {/* Hero Section - Background image removed */}
        <section id="home" className="relative overflow-hidden">
          {/* Embossed Logo Background Effect */}
          <div className="embossed-logo absolute inset-0 opacity-5 dark:opacity-10"></div>

          {/* Gradient Blur Blobs */}
          <div className="gradient-blob-1"></div>
          <div className="gradient-blob-2"></div>

          <div className="relative container px-4 py-24 md:py-32 lg:py-40">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="max-w-3xl mx-auto text-center"
            >
              <div className="inline-block mb-6">
                <div className="flex items-center justify-center rounded-full bg-primary/10 p-2 text-primary">
                  <TrendingUp className="h-6 w-6" />
                </div>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6">
                We craft financial solutions for your business success
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Navigate complexity, seize opportunities, and accelerate growth with our comprehensive financial
                expertise.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="outline" asChild>
                  <Link href="#services">Learn More</Link>
                </Button>
              </div>
            </motion.div>
          </div>

          {/* Glassmorphism card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="container px-4 pb-16 relative z-10"
          >
            <div className="max-w-4xl mx-auto backdrop-blur-md bg-background/60 border rounded-xl shadow-lg p-6 md:p-8">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <BarChart3 className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-medium mb-2">Strategic Planning</h3>
                  <p className="text-sm text-muted-foreground">
                    Comprehensive financial roadmaps tailored to your goals
                  </p>
                </div>
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <PieChart className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-medium mb-2">Investment Analysis</h3>
                  <p className="text-sm text-muted-foreground">Data-driven insights to optimize your portfolio</p>
                </div>
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <LineChart className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-medium mb-2">Growth Acceleration</h3>
                  <p className="text-sm text-muted-foreground">Strategies to scale your business efficiently</p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* About Us Section */}
        <section className="py-16 md:py-24">
          <div className="container px-4">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">About StaticFlow</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                We are a team of financial experts dedicated to helping businesses navigate complex financial landscapes
                and achieve sustainable growth.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="relative h-[400px] rounded-lg overflow-hidden"
              >
                <Image
                  src="/financial-team-meeting.png"
                  alt="StaticFlow team"
                  fill
                  className="object-cover"
                  priority
                  unoptimized
                />
              </motion.div>
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
                <h3 className="text-2xl font-bold mb-4">Our Story</h3>
                <p className="text-muted-foreground mb-4">
                  Founded in 2020, StaticFlow began with a simple mission: to provide businesses with the financial
                  expertise they need to thrive in an increasingly complex economic environment.
                </p>
                <p className="text-muted-foreground mb-6">
                  Our founders, with over 30 years of combined experience in investment banking, private equity, and
                  corporate finance, recognized that many businesses struggle to access high-quality financial advisory
                  services without the prohibitive costs of full-time executives or large consulting firms.
                </p>
                <Button asChild className="group">
                  <Link href="/about">
                    Read More
                    <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Section - New Sticky Implementation */}
        <StickyServicesSection />

        {/* Why Choose StaticFlow Section */}
        <section className="py-16 md:py-24 bg-muted/50">
          <div className="container px-4">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">Why Choose StaticFlow</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Our expertise and approach set us apart in delivering exceptional financial services
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto"
            >
              <motion.div variants={fadeInUp} className="bg-background rounded-lg p-6 shadow-sm border">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Expert Team</h3>
                <p className="text-muted-foreground">
                  Led by professionals with 30+ years of experience in investment banking, venture capital, and
                  corporate finance.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="bg-background rounded-lg p-6 shadow-sm border">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Network className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Investor Network</h3>
                <p className="text-muted-foreground">
                  Access to 350+ VC/PE funds, family offices, and angel investors across various sectors and investment
                  stages.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="bg-background rounded-lg p-6 shadow-sm border">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Scalable Solutions</h3>
                <p className="text-muted-foreground">
                  Services that grow with your business without increasing fixed costs, providing flexibility as you
                  expand.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="bg-background rounded-lg p-6 shadow-sm border">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <BarChart3 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Data-Driven Approach</h3>
                <p className="text-muted-foreground">
                  Real-time financial dashboards and analytics for informed decision-making and strategic planning.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Success Stories Section */}
        <section id="success-stories" className="py-16 md:py-24">
          <div className="container px-4">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">Success Stories</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Real results we've delivered for our clients through strategic financial solutions
              </p>
            </motion.div>

            <TestimonialSlider />
          </div>
        </section>

        {/* Team Section - Replaced with custom implementation */}
        <TeamSection />

        {/* New Advisors Section */}
        <section id="advisors" className="py-16 md:py-24 bg-muted/50">
          <div className="container px-4">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">Our Advisory Board</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Distinguished experts who provide strategic guidance and industry insights to our team
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto"
            >
              <motion.div variants={fadeInUp}>
                <Card className="h-full">
                  <CardHeader className="text-center">
                    <CardTitle>Kaushik Majumdhar</CardTitle>
                    <CardDescription className="font-medium text-primary">Legal Advisor</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <Card className="h-full">
                  <CardHeader className="text-center">
                    <CardTitle>Mahadevan S</CardTitle>
                    <CardDescription className="font-medium text-primary">Legal Advisor</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <Card className="h-full">
                  <CardHeader className="text-center">
                    <CardTitle>S Kailasam</CardTitle>
                    <CardDescription className="font-medium text-primary">FEMA & Corporate Advisor</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <Card className="h-full">
                  <CardHeader className="text-center">
                    <CardTitle>Harsha T S</CardTitle>
                    <CardDescription className="font-medium text-primary">Company Secretary</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <Card className="h-full">
                  <CardHeader className="text-center">
                    <CardTitle>Anagha S Beedu</CardTitle>
                    <CardDescription className="font-medium text-primary">Legal Consultant</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <Card className="h-full">
                  <CardHeader className="text-center">
                    <CardTitle>Himanshu Bhattacharjee</CardTitle>
                    <CardDescription className="font-medium text-primary">Business Advisor</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <Card className="h-full">
                  <CardHeader className="text-center">
                    <CardTitle>Hormaz Charna</CardTitle>
                    <CardDescription className="font-medium text-primary">M&A Advisor</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <Card className="h-full">
                  <CardHeader className="text-center">
                    <CardTitle>R Vijay</CardTitle>
                    <CardDescription className="font-medium text-primary">M&A Advisor</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 md:py-24 bg-muted/50">
          <div className="container px-4">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Financial Future?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Schedule a consultation with our expert team to discuss how we can help you achieve your financial
                goals.
              </p>
              <Button asChild size="lg">
                <Link href="/contact">
                  Contact Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Floating Contact Button */}
        <div className="fixed bottom-6 right-6 z-50">
          <Button asChild size="lg" className="rounded-full shadow-lg h-14 w-14 p-0">
            <Link href="/contact">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span className="sr-only">Contact Us</span>
            </Link>
          </Button>
        </div>
      </main>

      <footer className="border-t py-8 md:py-12 relative overflow-hidden">
        {/* Embossed Logo Background Effect */}
        <div className="embossed-logo absolute inset-0 opacity-5 dark:opacity-10"></div>

        <div className="container px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <Logo size="small" />
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Comprehensive financial solutions for businesses at every stage of growth.
              </p>
              <div className="flex space-x-4">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                  <span className="sr-only">Facebook</span>
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                  </svg>
                  <span className="sr-only">Twitter</span>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                  <span className="sr-only">LinkedIn</span>
                </a>
              </div>
            </div>
            <div>
              <h3 className="font-medium mb-4">Services</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="#services" className="text-muted-foreground hover:text-foreground">
                    Fundraising
                  </Link>
                </li>
                <li>
                  <Link href="#services" className="text-muted-foreground hover:text-foreground">
                    Virtual CFO
                  </Link>
                </li>
                <li>
                  <Link href="/services/legal-compliance" className="text-muted-foreground hover:text-foreground">
                    Mergers & Acquisitions
                  </Link>
                </li>
                <li>
                  <Link href="/services/professional-network" className="text-muted-foreground hover:text-foreground">
                    Private Trust Management
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-4">Company</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/about" className="text-muted-foreground hover:text-foreground">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="#team" className="text-muted-foreground hover:text-foreground">
                    Team
                  </Link>
                </li>
                <li>
                  <Link href="#advisors" className="text-muted-foreground hover:text-foreground">
                    Advisors
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-muted-foreground hover:text-foreground">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-4">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/terms" className="text-muted-foreground hover:text-foreground">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="text-muted-foreground hover:text-foreground">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/cookies" className="text-muted-foreground hover:text-foreground">
                    Cookie Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} StaticFlow. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
