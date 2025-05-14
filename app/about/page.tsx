"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronRight, TrendingUp, Users, BarChart3, Globe, Award, ArrowRight, ChevronLeft } from "lucide-react"
import { Logo } from "@/components/logo"
import Image from "next/image"

export default function AboutPage() {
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
        {/* Embossed Logo Background Effect */}
        <div className="embossed-logo absolute inset-0 opacity-5 dark:opacity-10"></div>

        {/* Gradient Blur Blobs */}
        <div className="gradient-blob-1"></div>
        <div className="gradient-blob-2"></div>

        <div className="container px-4">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6">About StaticFlow</h1>
            <p className="text-lg text-muted-foreground mb-8">
              We are a boutique financial consultancy providing comprehensive services to help businesses navigate
              complex financial landscapes and achieve sustainable growth.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-24">
        <div className="container px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <p className="text-muted-foreground mb-4">
                Founded by professionals with over 30 years of combined experience in investment banking, private
                equity, and corporate finance, StaticFlow began with a simple mission: to provide businesses with the
                financial expertise they need to thrive in an increasingly complex economic environment.
              </p>
              <p className="text-muted-foreground mb-4">
                Our founders recognized that many businesses struggle to access high-quality financial advisory services
                without the prohibitive costs of full-time executives or large consulting firms. This insight led to the
                creation of StaticFlow - a boutique firm offering specialized financial expertise at reasonable costs.
              </p>
              <p className="text-muted-foreground mb-6">
                Today, StaticFlow has grown into a trusted partner for businesses across multiple industries, from
                early-stage startups to established enterprises, helping them navigate financial challenges and
                capitalize on growth opportunities.
              </p>
              <Button asChild className="group">
                <Link href="#values">
                  Learn More About Our Values
                  <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="relative h-[400px] rounded-lg overflow-hidden"
            >
              <Image
                src="/financial-consulting-team-meeting.png"
                alt="StaticFlow team"
                fill
                className="object-cover"
                priority
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Rest of the page content... */}
      {/* Our Values */}
      <section id="values" className="py-16 md:py-24 bg-muted/50 relative overflow-hidden">
        {/* Embossed Logo Background Effect */}
        <div className="embossed-logo absolute inset-0 opacity-5 dark:opacity-10"></div>

        <div className="container px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              These principles guide everything we do and define how we work with our clients
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <motion.div variants={fadeInUp} className="bg-background rounded-lg p-6 shadow-sm border">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Client Partnership</h3>
              <p className="text-muted-foreground">
                We view ourselves as an extension of your team, fully invested in your success and committed to building
                long-term relationships based on trust and mutual growth.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-background rounded-lg p-6 shadow-sm border">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <BarChart3 className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Data-Driven Approach</h3>
              <p className="text-muted-foreground">
                Our recommendations and strategies are grounded in thorough analysis and backed by data, ensuring that
                your financial decisions are based on solid evidence rather than assumptions.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-background rounded-lg p-6 shadow-sm border">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Globe className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Global Perspective</h3>
              <p className="text-muted-foreground">
                With experience across international markets and diverse industries, we bring a global perspective to
                local challenges, helping you navigate complex financial landscapes.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-background rounded-lg p-6 shadow-sm border">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Award className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Excellence</h3>
              <p className="text-muted-foreground">
                We are committed to delivering the highest quality of service in everything we do, continuously
                improving our processes and staying at the forefront of financial best practices.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-background rounded-lg p-6 shadow-sm border">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Growth Mindset</h3>
              <p className="text-muted-foreground">
                We believe in continuous learning and adaptation, both for ourselves and our clients, embracing change
                and innovation to stay ahead in a rapidly evolving financial landscape.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-background rounded-lg p-6 shadow-sm border">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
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
                  className="h-6 w-6 text-primary"
                >
                  <path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Integrity</h3>
              <p className="text-muted-foreground">
                We uphold the highest ethical standards in all our interactions, providing honest advice and maintaining
                confidentiality, even when it means having difficult conversations.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24">
        <div className="container px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold mb-4">Why Choose StaticFlow</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              What sets us apart from other financial consulting firms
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
                src="/financial-advisor-client-meeting.png"
                alt="StaticFlow team working"
                fill
                className="object-cover"
              />
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-bold">1</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Experienced Team</h3>
                    <p className="text-muted-foreground">
                      Our team consists of seasoned professionals with backgrounds in investment banking, private
                      equity, corporate finance, and strategic consulting.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-bold">2</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Tailored Solutions</h3>
                    <p className="text-muted-foreground">
                      We don't believe in one-size-fits-all approaches. Every solution we provide is customized to your
                      specific business needs, goals, and industry context.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-bold">3</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Extensive Network</h3>
                    <p className="text-muted-foreground">
                      Our connections with over 400 active investors, industry experts, and service providers give you
                      access to opportunities and resources beyond financial consulting.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-bold">4</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Proven Track Record</h3>
                    <p className="text-muted-foreground">
                      We've helped businesses across various sectors secure funding, optimize operations, and achieve
                      sustainable growth, with a high rate of client satisfaction and retention.
                    </p>
                  </div>
                </li>
              </ul>
              <div className="mt-8">
                <Button asChild className="group">
                  <Link href="/contact">
                    Get in Touch
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-muted/50">
        <div className="container px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl font-bold mb-6">Ready to Transform Your Financial Strategy?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Schedule a consultation with our expert team to discuss how we can help you achieve your financial goals.
            </p>
            <Button asChild size="lg">
              <Link href="/contact">Schedule a Consultation</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
