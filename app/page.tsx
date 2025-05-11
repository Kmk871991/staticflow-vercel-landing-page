"use client"

import { useEffect, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { useTheme } from "next-themes"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  ChevronRight,
  Sun,
  Moon,
  TrendingUp,
  BarChart3,
  PieChart,
  LineChart,
  Shield,
  Users,
  ArrowRight,
  Menu,
  X,
  Github,
  Linkedin,
  Twitter,
  FileSpreadsheet,
  Handshake,
  UserPlus,
  Briefcase,
  DollarSign,
  User,
  UserCheck,
  Network,
} from "lucide-react"
import { Logo } from "@/components/logo"

export default function Home() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0, 0.05], [1, 0])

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
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Logo />

          <nav className="hidden md:flex items-center gap-6">
            <Link href="#" className="text-sm font-medium transition-colors hover:text-primary">
              Home
            </Link>
            <Link href="#services" className="text-sm font-medium transition-colors hover:text-primary">
              Services
            </Link>
            <Link href="#cfo" className="text-sm font-medium transition-colors hover:text-primary">
              Virtual CFO
            </Link>
            <Link href="#value" className="text-sm font-medium transition-colors hover:text-primary">
              Value-Added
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
            className="md:hidden border-t"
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
                href="#cfo"
                className="text-sm font-medium transition-colors hover:text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                Virtual CFO
              </Link>
              <Link
                href="#value"
                className="text-sm font-medium transition-colors hover:text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                Value-Added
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
                <Button size="lg" className="group" asChild>
                  <Link href="/contact">
                    Get Started
                    <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="#cfo">Learn More</Link>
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
                <Image src="/financial-team-meeting.png" alt="StaticFlow team" fill className="object-cover" priority />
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

        {/* Fundraising Services */}
        <section id="services" className="py-16 md:py-24">
          <div className="container px-4">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">Our Services</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Comprehensive financial solutions tailored to your business needs
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid md:grid-cols-3 gap-6"
            >
              <motion.div variants={fadeInUp}>
                <Card className="h-full transition-all hover:shadow-md">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <TrendingUp className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>Fundraising Services</CardTitle>
                    <CardDescription>Connecting startups with our network of 350+ investors</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">We are with you from pitch deck to payout:</p>
                    <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <ChevronRight className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>Equity fundraising from seed to pre-IPO</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ChevronRight className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>Debt fundraising from various financial institutions</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ChevronRight className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>Special situations and alternative funding options</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <Card className="h-full transition-all hover:shadow-md">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <BarChart3 className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>Virtual CFO Services</CardTitle>
                    <CardDescription>Comprehensive financial management solutions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Expert financial guidance without the cost of a full-time executive:
                    </p>
                    <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <ChevronRight className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>Finance, accounting & compliance services</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ChevronRight className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>Financial planning & analysis</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ChevronRight className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>MIS reporting & performance tracking</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <Card className="h-full transition-all hover:shadow-md">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <LineChart className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>Fund Accounting & Compliance</CardTitle>
                    <CardDescription>Specialized services for VCs and AIFs</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      End-to-end fund management and regulatory expertise:
                    </p>
                    <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <ChevronRight className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>NAV calculations and investor reporting</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ChevronRight className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>SEBI compliance and regulatory reporting</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ChevronRight className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>Capital call and distribution management</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Virtual CFO Services */}
        <section id="cfo" className="py-16 md:py-24">
          <div className="container px-4">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">Virtual CFO Services</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Comprehensive financial management solutions without the overhead of a full-time executive
              </p>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
              <Tabs defaultValue="accounting" className="max-w-4xl mx-auto">
                <div className="flex flex-col gap-4 mb-8">
                  <TabsList className="grid grid-cols-2 md:grid-cols-4">
                    <TabsTrigger value="accounting">Accounting & Tax</TabsTrigger>
                    <TabsTrigger value="planning">Financial Planning</TabsTrigger>
                    <TabsTrigger value="reporting">MIS Reporting</TabsTrigger>
                    <TabsTrigger value="compliance">Audit & Compliance</TabsTrigger>
                  </TabsList>
                  <TabsList className="grid grid-cols-3">
                    <TabsTrigger value="fund">Fund/AIF Setup</TabsTrigger>
                    <TabsTrigger value="ma">M&A</TabsTrigger>
                    <TabsTrigger value="trust">Private Trust</TabsTrigger>
                  </TabsList>
                </div>

                <TabsContent value="accounting" className="p-6 bg-background rounded-lg border">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-xl font-semibold mb-4">Accounting, Tax & Regulatory</h3>
                      <p className="text-muted-foreground mb-4">
                        Comprehensive accounting services, tax planning, and regulatory compliance to keep your business
                        on solid financial footing.
                      </p>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Bookkeeping and financial record maintenance</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Tax planning and compliance</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Statutory and regulatory filings</span>
                        </li>
                      </ul>
                      <div className="mt-6">
                        <Button asChild>
                          <Link href="/services/accounting-tax">
                            Learn More
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                    <div className="flex items-center justify-center">
                      <div className="w-full max-w-sm aspect-square bg-primary/10 rounded-full flex items-center justify-center">
                        <BarChart3 className="h-24 w-24 text-primary" />
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="planning" className="p-6 bg-background rounded-lg border">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-xl font-semibold mb-4">Financial Planning & Analysis</h3>
                      <p className="text-muted-foreground mb-4">
                        Strategic financial planning, budgeting, and analysis to drive informed decision-making and
                        business growth.
                      </p>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Financial forecasting and modeling</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Budget development and management</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Cash flow optimization strategies</span>
                        </li>
                      </ul>
                      <div className="mt-6">
                        <Button asChild>
                          <Link href="/services/financial-planning">
                            Learn More
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                    <div className="flex items-center justify-center">
                      <div className="w-full max-w-sm aspect-square bg-primary/10 rounded-full flex items-center justify-center">
                        <LineChart className="h-24 w-24 text-primary" />
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="reporting" className="p-6 bg-background rounded-lg border">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-xl font-semibold mb-4">MIS Reporting & Performance Tracking</h3>
                      <p className="text-muted-foreground mb-4">
                        Comprehensive management information systems and performance metrics to monitor and improve
                        business operations.
                      </p>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>KPI development and tracking</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Custom financial dashboards</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Performance analysis and reporting</span>
                        </li>
                      </ul>
                      <div className="mt-6">
                        <Button asChild>
                          <Link href="/services/mis-reporting">
                            Learn More
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                    <div className="flex items-center justify-center">
                      <div className="w-full max-w-sm aspect-square bg-primary/10 rounded-full flex items-center justify-center">
                        <PieChart className="h-24 w-24 text-primary" />
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="compliance" className="p-6 bg-background rounded-lg border">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-xl font-semibold mb-4">Audit Support & Compliance Management</h3>
                      <p className="text-muted-foreground mb-4">
                        Comprehensive audit preparation and compliance management to ensure your business meets all
                        regulatory requirements.
                      </p>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Audit preparation and support</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Regulatory compliance monitoring</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Risk assessment and management</span>
                        </li>
                      </ul>
                      <div className="mt-6">
                        <Button asChild>
                          <Link href="/services/audit-compliance">
                            Learn More
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                    <div className="flex items-center justify-center">
                      <div className="w-full max-w-sm aspect-square bg-primary/10 rounded-full flex items-center justify-center">
                        <Shield className="h-24 w-24 text-primary" />
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="fund" className="p-6 bg-background rounded-lg border">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-xl font-semibold mb-4">Fund/AIF Setup, Administration & Accounting</h3>
                      <p className="text-muted-foreground mb-4">
                        Comprehensive services for setting up and managing Alternative Investment Funds, including
                        regulatory compliance and investor relations.
                      </p>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Fund structure design and implementation</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Regulatory compliance and reporting</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Investor relations and communication</span>
                        </li>
                      </ul>
                    </div>
                    <div className="flex items-center justify-center">
                      <div className="w-full max-w-sm aspect-square bg-primary/10 rounded-full flex items-center justify-center">
                        <FileSpreadsheet className="h-24 w-24 text-primary" />
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="ma" className="p-6 bg-background rounded-lg border">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-xl font-semibold mb-4">Mergers & Acquisitions</h3>
                      <p className="text-muted-foreground mb-4">
                        End-to-end M&A advisory services to guide you through complex transactions from planning to
                        execution.
                      </p>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Target identification and evaluation</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Due diligence coordination and management</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Transaction structuring and negotiation support</span>
                        </li>
                      </ul>
                    </div>
                    <div className="flex items-center justify-center">
                      <div className="w-full max-w-sm aspect-square bg-primary/10 rounded-full flex items-center justify-center">
                        <Handshake className="h-24 w-24 text-primary" />
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="trust" className="p-6 bg-background rounded-lg border">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-xl font-semibold mb-4">Structuring and Management of Private Trust</h3>
                      <p className="text-muted-foreground mb-4">
                        Specialized services for the establishment and management of private trusts for wealth
                        preservation and succession planning.
                      </p>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Trust structure design and implementation</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Asset protection and wealth preservation strategies</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Succession planning and governance</span>
                        </li>
                      </ul>
                    </div>
                    <div className="flex items-center justify-center">
                      <div className="w-full max-w-sm aspect-square bg-primary/10 rounded-full flex items-center justify-center">
                        <Shield className="h-24 w-24 text-primary" />
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </motion.div>
          </div>
        </section>

        {/* Value-Added Services */}
        <section id="value" className="py-16 md:py-24 bg-muted/50">
          <div className="container px-4">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">Value-Added Services</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Complementary services that enhance our core offerings and provide additional value to our clients
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="backdrop-blur-md bg-background/60 border rounded-xl shadow-md p-6"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Handshake className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Mergers & Acquisitions</h3>
                <p className="text-muted-foreground mb-6">
                  End-to-end M&A support for companies looking to be acquired or seeking acquisitions.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Deal sourcing through our vast network</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Deal structuring for win-win transactions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Valuation and due diligence facilitation</span>
                  </li>
                </ul>
                <Button asChild variant="ghost" className="mt-6 group">
                  <Link href="/services/legal-compliance">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="backdrop-blur-md bg-background/60 border rounded-xl shadow-md p-6"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <FileSpreadsheet className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Fund Setup & Private Trusts</h3>
                <p className="text-muted-foreground mb-6">
                  Expert guidance in establishing investment vehicles and managing private trusts.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>SEBI/GIFT CITY AIF and offshore fund setup</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Private trust structuring and formation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Ongoing operations and compliance management</span>
                  </li>
                </ul>
                <Button asChild variant="ghost" className="mt-6 group">
                  <Link href="/services/professional-network">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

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

        {/* Team Section - Updated with tabs */}
        <section id="team" className="py-16 md:py-24 relative overflow-hidden">
          {/* Embossed Logo Background Effect */}
          <div className="embossed-logo absolute inset-0 opacity-5 dark:opacity-10"></div>

          <div className="container px-4">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">Our Expert Team</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Meet our team of experienced financial professionals dedicated to your success
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="max-w-5xl mx-auto"
            >
              <Tabs defaultValue="founder" className="w-full">
                <TabsList className="grid grid-cols-2 md:grid-cols-4 mb-8 w-full">
                  <TabsTrigger value="founder">
                    <User className="h-4 w-4 mr-2" />
                    Founder
                  </TabsTrigger>
                  <TabsTrigger value="partners">
                    <UserCheck className="h-4 w-4 mr-2" />
                    Partners
                  </TabsTrigger>
                  <TabsTrigger value="investment">
                    <Briefcase className="h-4 w-4 mr-2" />
                    Investment Team
                  </TabsTrigger>
                  <TabsTrigger value="finance">
                    <DollarSign className="h-4 w-4 mr-2" />
                    Finance Team
                  </TabsTrigger>
                </TabsList>

                {/* Founder Tab */}
                <TabsContent value="founder">
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div className="relative aspect-[4/3] md:h-[400px]">
                      <Image
                        src="/executive-founder.png"
                        alt="John Mitchell - Founder & CEO"
                        className="object-cover rounded-lg"
                        fill
                        priority
                      />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-2">John Mitchell</h3>
                      <p className="text-primary font-medium mb-4">Founder & CEO</p>
                      <p className="text-muted-foreground mb-4">
                        With over 20 years of experience in investment banking and private equity, John founded
                        StaticFlow with a vision to democratize access to high-quality financial advisory services.
                      </p>
                      <p className="text-muted-foreground mb-6">
                        Prior to StaticFlow, John held leadership positions at Goldman Sachs and BlackRock, where he
                        advised Fortune 500 companies on strategic financial initiatives and led numerous successful M&A
                        transactions.
                      </p>
                      <div className="flex space-x-4">
                        <a href="#" className="text-muted-foreground hover:text-primary">
                          <Linkedin className="h-5 w-5" />
                          <span className="sr-only">LinkedIn</span>
                        </a>
                        <a href="#" className="text-muted-foreground hover:text-primary">
                          <Twitter className="h-5 w-5" />
                          <span className="sr-only">Twitter</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                {/* Partners Tab */}
                <TabsContent value="partners">
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <Card className="overflow-hidden">
                      <div className="aspect-[4/3] relative">
                        <Image
                          src="/professional-female-financial-advisor.png"
                          alt="Sarah Johnson - Managing Partner"
                          className="object-cover w-full h-full"
                          width={400}
                          height={300}
                          priority
                        />
                      </div>
                      <CardHeader>
                        <CardTitle>Sarah Johnson</CardTitle>
                        <CardDescription>Managing Partner</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">
                          15+ years of experience in investment banking and financial consulting with expertise in M&A
                          and fundraising.
                        </p>
                        <div className="flex space-x-4">
                          <a href="#" className="text-muted-foreground hover:text-primary">
                            <Linkedin className="h-5 w-5" />
                            <span className="sr-only">LinkedIn</span>
                          </a>
                          <a href="#" className="text-muted-foreground hover:text-primary">
                            <Twitter className="h-5 w-5" />
                            <span className="sr-only">Twitter</span>
                          </a>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="overflow-hidden">
                      <div className="aspect-[4/3] relative">
                        <Image
                          src="/senior-partner-portrait.png"
                          alt="Robert Chang - Senior Partner"
                          className="object-cover w-full h-full"
                          width={400}
                          height={300}
                          priority
                        />
                      </div>
                      <CardHeader>
                        <CardTitle>Robert Chang</CardTitle>
                        <CardDescription>Senior Partner</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">
                          Former CFO with extensive experience in corporate finance, strategic planning, and operational
                          efficiency.
                        </p>
                        <div className="flex space-x-4">
                          <a href="#" className="text-muted-foreground hover:text-primary">
                            <Linkedin className="h-5 w-5" />
                            <span className="sr-only">LinkedIn</span>
                          </a>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="overflow-hidden">
                      <div className="aspect-[4/3] relative">
                        <Image
                          src="/legal-partner-portrait.png"
                          alt="Lisa Warren - Partner, Legal"
                          className="object-cover w-full h-full"
                          width={400}
                          height={300}
                          priority
                        />
                      </div>
                      <CardHeader>
                        <CardTitle>Lisa Warren</CardTitle>
                        <CardDescription>Partner, Legal</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">
                          Attorney with specialized experience in financial regulations, compliance, and corporate
                          structuring.
                        </p>
                        <div className="flex space-x-4">
                          <a href="#" className="text-muted-foreground hover:text-primary">
                            <Linkedin className="h-5 w-5" />
                            <span className="sr-only">LinkedIn</span>
                          </a>
                          <a href="#" className="text-muted-foreground hover:text-primary">
                            <Twitter className="h-5 w-5" />
                            <span className="sr-only">Twitter</span>
                          </a>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Investment Team Tab */}
                <TabsContent value="investment">
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <Card className="overflow-hidden">
                      <div className="aspect-[4/3] relative">
                        <Image
                          src="/investment-director-portrait.png"
                          alt="Michael Chen - Investment Director"
                          className="object-cover w-full h-full"
                          width={400}
                          height={300}
                          priority
                        />
                      </div>
                      <CardHeader>
                        <CardTitle>Michael Chen</CardTitle>
                        <CardDescription>Investment Director</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">
                          Former VC partner with deep expertise in tech startups and growth-stage investments across
                          multiple sectors.
                        </p>
                        <div className="flex space-x-4">
                          <a href="#" className="text-muted-foreground hover:text-primary">
                            <Linkedin className="h-5 w-5" />
                            <span className="sr-only">LinkedIn</span>
                          </a>
                          <a href="#" className="text-muted-foreground hover:text-primary">
                            <Github className="h-5 w-5" />
                            <span className="sr-only">GitHub</span>
                          </a>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="overflow-hidden">
                      <div className="aspect-[4/3] relative">
                        <Image
                          src="/investment-analyst-portrait.png"
                          alt="Jessica Rodriguez - Senior Analyst"
                          className="object-cover w-full h-full"
                          width={400}
                          height={300}
                          priority
                        />
                      </div>
                      <CardHeader>
                        <CardTitle>Jessica Rodriguez</CardTitle>
                        <CardDescription>Senior Analyst</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">
                          Data-driven analyst with expertise in financial modeling, market research, and investment due
                          diligence.
                        </p>
                        <div className="flex space-x-4">
                          <a href="#" className="text-muted-foreground hover:text-primary">
                            <Linkedin className="h-5 w-5" />
                            <span className="sr-only">LinkedIn</span>
                          </a>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="overflow-hidden">
                      <div className="aspect-[4/3] relative">
                        <Image
                          src="/venture-partner-portrait.png"
                          alt="David Wu - Venture Partner"
                          className="object-cover w-full h-full"
                          width={400}
                          height={300}
                          priority
                        />
                      </div>
                      <CardHeader>
                        <CardTitle>David Wu</CardTitle>
                        <CardDescription>Venture Partner</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">
                          Experienced entrepreneur and angel investor with a network of connections across the startup
                          ecosystem.
                        </p>
                        <div className="flex space-x-4">
                          <a href="#" className="text-muted-foreground hover:text-primary">
                            <Linkedin className="h-5 w-5" />
                            <span className="sr-only">LinkedIn</span>
                          </a>
                          <a href="#" className="text-muted-foreground hover:text-primary">
                            <Twitter className="h-5 w-5" />
                            <span className="sr-only">Twitter</span>
                          </a>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Finance Team Tab */}
                <TabsContent value="finance">
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <Card className="overflow-hidden">
                      <div className="aspect-[4/3] relative">
                        <Image
                          src="/indian-female-legal-compliance-head.png"
                          alt="Priya Sharma - Finance Director"
                          className="object-cover w-full h-full"
                          width={400}
                          height={300}
                          priority
                        />
                      </div>
                      <CardHeader>
                        <CardTitle>Priya Sharma</CardTitle>
                        <CardDescription>Finance Director</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">
                          Specialized in financial regulations and compliance with experience across international
                          markets and jurisdictions.
                        </p>
                        <div className="flex space-x-4">
                          <a href="#" className="text-muted-foreground hover:text-primary">
                            <Linkedin className="h-5 w-5" />
                            <span className="sr-only">LinkedIn</span>
                          </a>
                          <a href="#" className="text-muted-foreground hover:text-primary">
                            <Twitter className="h-5 w-5" />
                            <span className="sr-only">Twitter</span>
                          </a>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="overflow-hidden">
                      <div className="aspect-[4/3] relative">
                        <Image
                          src="/accounting-manager-portrait.png"
                          alt="Thomas Anderson - Accounting Manager"
                          className="object-cover w-full h-full"
                          width={400}
                          height={300}
                          priority
                        />
                      </div>
                      <CardHeader>
                        <CardTitle>Thomas Anderson</CardTitle>
                        <CardDescription>Accounting Manager</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">
                          Certified accountant with expertise in tax planning, financial reporting, and audit
                          management.
                        </p>
                        <div className="flex space-x-4">
                          <a href="#" className="text-muted-foreground hover:text-primary">
                            <Linkedin className="h-5 w-5" />
                            <span className="sr-only">LinkedIn</span>
                          </a>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="overflow-hidden">
                      <div className="aspect-[4/3] relative">
                        <Image
                          src="/financial-analyst-portrait.png"
                          alt="Sophia Kim - Financial Analyst"
                          className="object-cover w-full h-full"
                          width={400}
                          height={300}
                          priority
                        />
                      </div>
                      <CardHeader>
                        <CardTitle>Sophia Kim</CardTitle>
                        <CardDescription>Financial Analyst</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">
                          Data-driven analyst specializing in financial modeling, forecasting, and performance metrics.
                        </p>
                        <div className="flex space-x-4">
                          <a href="#" className="text-muted-foreground hover:text-primary">
                            <Linkedin className="h-5 w-5" />
                            <span className="sr-only">LinkedIn</span>
                          </a>
                          <a href="#" className="text-muted-foreground hover:text-primary">
                            <Github className="h-5 w-5" />
                            <span className="sr-only">GitHub</span>
                          </a>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </motion.div>
          </div>
        </section>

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
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
            >
              <motion.div variants={fadeInUp}>
                <Card className="h-full">
                  <CardHeader className="text-center">
                    <div className="w-24 h-24 rounded-full bg-primary/10 mx-auto flex items-center justify-center mb-4">
                      <UserPlus className="h-12 w-12 text-primary" />
                    </div>
                    <CardTitle>Dr. Elizabeth Morgan</CardTitle>
                    <CardDescription className="font-medium text-primary">
                      Former Federal Reserve Economist
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-muted-foreground mb-4">
                      Brings invaluable insights on monetary policy, economic trends, and financial regulations from her
                      15 years at the Federal Reserve.
                    </p>
                    <div className="flex justify-center space-x-4">
                      <a href="#" className="text-muted-foreground hover:text-primary">
                        <Linkedin className="h-5 w-5" />
                        <span className="sr-only">LinkedIn</span>
                      </a>
                      <a href="#" className="text-muted-foreground hover:text-primary">
                        <Twitter className="h-5 w-5" />
                        <span className="sr-only">Twitter</span>
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <Card className="h-full">
                  <CardHeader className="text-center">
                    <div className="w-24 h-24 rounded-full bg-primary/10 mx-auto flex items-center justify-center mb-4">
                      <UserPlus className="h-12 w-12 text-primary" />
                    </div>
                    <CardTitle>Richard Steinberg</CardTitle>
                    <CardDescription className="font-medium text-primary">Tech Industry Veteran</CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-muted-foreground mb-4">
                      Former CEO of multiple successful tech startups with expertise in scaling businesses and
                      navigating venture capital ecosystems.
                    </p>
                    <div className="flex justify-center space-x-4">
                      <a href="#" className="text-muted-foreground hover:text-primary">
                        <Linkedin className="h-5 w-5" />
                        <span className="sr-only">LinkedIn</span>
                      </a>
                      <a href="#" className="text-muted-foreground hover:text-primary">
                        <Github className="h-5 w-5" />
                        <span className="sr-only">GitHub</span>
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <Card className="h-full">
                  <CardHeader className="text-center">
                    <div className="w-24 h-24 rounded-full bg-primary/10 mx-auto flex items-center justify-center mb-4">
                      <UserPlus className="h-12 w-12 text-primary" />
                    </div>
                    <CardTitle>Amara Patel</CardTitle>
                    <CardDescription className="font-medium text-primary">Global Markets Strategist</CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-muted-foreground mb-4">
                      International finance expert with extensive experience in emerging markets, cross-border
                      transactions, and global economic trends.
                    </p>
                    <div className="flex justify-center space-x-4">
                      <a href="#" className="text-muted-foreground hover:text-primary">
                        <Linkedin className="h-5 w-5" />
                        <span className="sr-only">LinkedIn</span>
                      </a>
                      <a href="#" className="text-muted-foreground hover:text-primary">
                        <Twitter className="h-5 w-5" />
                        <span className="sr-only">Twitter</span>
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Contact CTA - Updated to redirect to thank-you page */}
        <section id="contact" className="py-16 md:py-24 bg-muted/50">
          <div className="container px-4">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="max-w-3xl mx-auto backdrop-blur-md bg-background/60 border rounded-xl shadow-lg p-8"
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Financial Future?</h2>
                <p className="text-muted-foreground">
                  Schedule a consultation with our expert team to discuss your specific needs and how we can help you
                  achieve your financial goals.
                </p>
              </div>
              <form action="/thank-you" method="GET" className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="service" className="text-sm font-medium">
                      Service of Interest
                    </label>
                    <select
                      id="service"
                      name="service"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <option value="">Select a service</option>
                      <option value="fundraising">Fundraising Services</option>
                      <option value="cfo">Virtual CFO Services</option>
                      <option value="ma">Mergers & Acquisitions</option>
                      <option value="aif">AIF Fund Administration</option>
                      <option value="trust">Private Trust Management</option>
                      <option value="other">Other Services</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      placeholder="Briefly describe your needs"
                    />
                  </div>
                </div>
                <div className="md:col-span-2 text-center">
                  <Button asChild size="lg" className="w-full md:w-auto">
                    <Link href="/thank-you">Schedule Consultation</Link>
                  </Button>
                </div>
              </form>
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
                <a href="#" className="text-muted-foreground hover:text-foreground">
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
                <a href="#" className="text-muted-foreground hover:text-foreground">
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
                <a href="#" className="text-muted-foreground hover:text-foreground">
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
                  <a href="#services" className="text-muted-foreground hover:text-foreground">
                    Fundraising
                  </a>
                </li>
                <li>
                  <a href="#cfo" className="text-muted-foreground hover:text-foreground">
                    Virtual CFO
                  </a>
                </li>
                <li>
                  <a href="#" className="text-muted-foreground hover:text-foreground">
                    Mergers & Acquisitions
                  </a>
                </li>
                <li>
                  <a href="#" className="text-muted-foreground hover:text-foreground">
                    Private Trust Management
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-4">Company</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="/about" className="text-muted-foreground hover:text-foreground">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#team" className="text-muted-foreground hover:text-foreground">
                    Team
                  </a>
                </li>
                <li>
                  <a href="#advisors" className="text-muted-foreground hover:text-foreground">
                    Advisors
                  </a>
                </li>
                <li>
                  <a href="/contact" className="text-muted-foreground hover:text-foreground">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-4">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="text-muted-foreground hover:text-foreground">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="text-muted-foreground hover:text-foreground">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="text-muted-foreground hover:text-foreground">
                    Cookie Policy
                  </a>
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
