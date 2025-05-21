"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { ChevronRight, TrendingUp, BarChart3, LineChart, Handshake, FileSpreadsheet } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

// Define the service data structure
type Service = {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  content: React.ReactNode
}

export function StickyServicesSection() {
  const [activeService, setActiveService] = useState<string>("fundraising")
  const sectionRef = useRef<HTMLDivElement>(null)
  const serviceRefs = useRef<{ [key: string]: HTMLDivElement | null }>({})

  // Define services data
  const services: Service[] = [
    {
      id: "fundraising",
      title: "Fundraising Services",
      description: "Connecting startups with our network of 400+ investors",
      icon: <TrendingUp className="h-6 w-6 text-primary" />,
      content: (
        <div>
          <h3 className="text-2xl font-bold mb-4">Fundraising Services</h3>
          <p className="text-muted-foreground mb-6">
            We are with you from pitch deck to payout, providing comprehensive fundraising support tailored to your
            business needs.
          </p>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <ChevronRight className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h4 className="font-medium">Equity and Convertible Notes</h4>
                <p className="text-sm text-muted-foreground">
                  From seed to pre-IPO, we help structure and secure equity investments that align with your growth
                  strategy.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <ChevronRight className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h4 className="font-medium">Debt Fundraising</h4>
                <p className="text-sm text-muted-foreground">
                  Access various debt instruments and financial institutions to optimize your capital structure.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <ChevronRight className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h4 className="font-medium">Fundraising Structuring</h4>
                <p className="text-sm text-muted-foreground">
                  Comprehensive gap analysis and strategic structuring to maximize your fundraising potential.
                </p>
              </div>
            </li>
          </ul>
        </div>
      ),
    },
    {
      id: "cfo",
      title: "Virtual CFO Services",
      description: "Comprehensive financial management solutions",
      icon: <BarChart3 className="h-6 w-6 text-primary" />,
      content: (
        <div>
          <h3 className="text-2xl font-bold mb-4">Virtual CFO Services</h3>
          <p className="text-muted-foreground mb-6">
            Expert financial guidance without the cost of a full-time executive, providing strategic oversight and
            operational excellence.
          </p>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <ChevronRight className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h4 className="font-medium">Finance & Accounting</h4>
                <p className="text-sm text-muted-foreground">
                  Comprehensive bookkeeping, financial reporting, and accounting services to maintain accurate records.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <ChevronRight className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h4 className="font-medium">Financial Planning & Analysis</h4>
                <p className="text-sm text-muted-foreground">
                  Strategic budgeting, forecasting, and financial modeling to drive informed decision-making.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <ChevronRight className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h4 className="font-medium">MIS Reporting & Performance Tracking</h4>
                <p className="text-sm text-muted-foreground">
                  Custom dashboards and KPI tracking to monitor business performance and identify opportunities.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <ChevronRight className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h4 className="font-medium">Audit & Compliance</h4>
                <p className="text-sm text-muted-foreground">
                  Comprehensive audit support and compliance management to ensure regulatory adherence.
                </p>
              </div>
            </li>
          </ul>
        </div>
      ),
    },
    {
      id: "fund",
      title: "Fund Accounting & Compliance",
      description: "Specialized services for VCs and AIFs",
      icon: <LineChart className="h-6 w-6 text-primary" />,
      content: (
        <div>
          <h3 className="text-2xl font-bold mb-4">Fund Accounting & Compliance</h3>
          <p className="text-muted-foreground mb-6">
            End-to-end fund management and regulatory expertise for venture capital firms and alternative investment
            funds.
          </p>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <ChevronRight className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h4 className="font-medium">Fund Structure Design</h4>
                <p className="text-sm text-muted-foreground">
                  Fund structure design and implementation tailored to your investment strategy and objectives.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <ChevronRight className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h4 className="font-medium">Regulatory Compliance</h4>
                <p className="text-sm text-muted-foreground">
                  SEBI compliance, regulatory reporting, and ongoing compliance management.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <ChevronRight className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h4 className="font-medium">Investor Relations</h4>
                <p className="text-sm text-muted-foreground">
                  Investor relations and communication to maintain transparency and trust.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <ChevronRight className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h4 className="font-medium">NAV Calculations</h4>
                <p className="text-sm text-muted-foreground">
                  Accurate and timely net asset value calculations and investor reporting.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <ChevronRight className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h4 className="font-medium">Capital Management</h4>
                <p className="text-sm text-muted-foreground">
                  Efficient capital call and distribution management to optimize fund operations.
                </p>
              </div>
            </li>
          </ul>
        </div>
      ),
    },
    {
      id: "ma",
      title: "Mergers & Acquisitions",
      description: "End-to-end M&A support for businesses",
      icon: <Handshake className="h-6 w-6 text-primary" />,
      content: (
        <div>
          <h3 className="text-2xl font-bold mb-4">Mergers & Acquisitions</h3>
          <p className="text-muted-foreground mb-6">
            End-to-end M&A support for companies looking to be acquired or seeking acquisitions, with strategic guidance
            throughout the process.
          </p>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <ChevronRight className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h4 className="font-medium">Deal Sourcing</h4>
                <p className="text-sm text-muted-foreground">
                  Leverage our vast network to identify and connect with potential acquisition targets or buyers.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <ChevronRight className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h4 className="font-medium">Deal Structuring</h4>
                <p className="text-sm text-muted-foreground">
                  Strategic transaction structuring to create win-win scenarios and maximize value.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <ChevronRight className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h4 className="font-medium">Due Diligence & Valuation</h4>
                <p className="text-sm text-muted-foreground">
                  Comprehensive due diligence coordination and accurate valuation services to ensure informed decisions.
                </p>
              </div>
            </li>
          </ul>
          <Button asChild variant="ghost" className="mt-6 group">
            <Link href="/services/legal-compliance">
              Learn More
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      ),
    },
    {
      id: "trust",
      title: "Fund Setup & Private Trusts",
      description: "Expert guidance for investment vehicles",
      icon: <FileSpreadsheet className="h-6 w-6 text-primary" />,
      content: (
        <div>
          <h3 className="text-2xl font-bold mb-4">Fund Setup & Private Trusts</h3>
          <p className="text-muted-foreground mb-6">
            Expert guidance in establishing investment vehicles and managing private trusts for wealth preservation and
            succession planning.
          </p>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <ChevronRight className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h4 className="font-medium">Fund Setup</h4>
                <p className="text-sm text-muted-foreground">
                  SEBI/GIFT CITY AIF and offshore fund setup with comprehensive regulatory compliance.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <ChevronRight className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h4 className="font-medium">Trust Structuring</h4>
                <p className="text-sm text-muted-foreground">
                  Private trust structuring and formation for effective wealth management and succession planning.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <ChevronRight className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h4 className="font-medium">Ongoing Management</h4>
                <p className="text-sm text-muted-foreground">
                  Comprehensive operations and compliance management for funds and trusts.
                </p>
              </div>
            </li>
          </ul>
          <Button asChild variant="ghost" className="mt-6 group">
            <Link href="/services/professional-network">
              Learn More
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      ),
    },
  ]

  // Set up intersection observer to detect which service is in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-service-id")
            if (id) setActiveService(id)
          }
        })
      },
      { threshold: 0.5 },
    )

    // Observe each service content section
    Object.keys(serviceRefs.current).forEach((key) => {
      if (serviceRefs.current[key]) {
        observer.observe(serviceRefs.current[key]!)
      }
    })

    return () => {
      observer.disconnect()
    }
  }, [])

  // Handle click on service card
  const handleServiceClick = (serviceId: string) => {
    setActiveService(serviceId)
    serviceRefs.current[serviceId]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    })
  }

  return (
    <section id="services" className="py-16 md:py-24" ref={sectionRef}>
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-4">Our Services</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive financial solutions tailored to your business needs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-12 gap-8">
          {/* Service cards - left side (sticky on desktop) */}
          <div className="md:col-span-4 lg:col-span-3">
            <div className="md:sticky md:top-24 space-y-4">
              {services.map((service) => (
                <div
                  key={service.id}
                  className={`p-4 rounded-lg cursor-pointer transition-all duration-300 ${
                    activeService === service.id
                      ? "bg-primary/10 border-l-4 border-primary"
                      : "bg-background hover:bg-muted/50 border-l-4 border-transparent"
                  }`}
                  onClick={() => handleServiceClick(service.id)}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      {service.icon}
                    </div>
                    <div>
                      <h3 className="font-medium">{service.title}</h3>
                      <p className="text-sm text-muted-foreground">{service.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Service content - right side */}
          <div className="md:col-span-8 lg:col-span-9">
            {services.map((service) => (
              <div
                key={service.id}
                ref={(el) => (serviceRefs.current[service.id] = el)}
                data-service-id={service.id}
                className="min-h-[50vh] py-8 md:py-16"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="bg-background rounded-lg p-6 shadow-sm border"
                >
                  {service.content}
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
