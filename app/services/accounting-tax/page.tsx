"use client"

import { motion } from "framer-motion"
import { BarChart3, FileText, Calculator, ClipboardCheck } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function AccountingTaxPage() {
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
    <div className="container px-4 py-12 md:py-16">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        className="max-w-3xl mx-auto text-center mb-12"
      >
        <div className="inline-block mb-6">
          <div className="flex items-center justify-center rounded-full bg-primary/10 p-3 text-primary">
            <BarChart3 className="h-8 w-8" />
          </div>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6">
          Accounting, Tax & Regulatory Services
        </h1>
        <p className="text-lg text-muted-foreground">
          Comprehensive accounting services, tax planning, and regulatory compliance to keep your business on solid
          financial footing.
        </p>
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16"
      >
        <motion.div variants={fadeInUp} className="bg-background rounded-lg p-6 shadow-sm border">
          <h2 className="text-2xl font-bold mb-4">Our Approach</h2>
          <p className="text-muted-foreground mb-6">
            We provide end-to-end accounting and tax services that go beyond basic compliance to deliver strategic
            insights that drive business growth. Our team of experienced professionals ensures that your financial
            records are accurate, up-to-date, and aligned with your business objectives.
          </p>
          <div className="w-full h-64 bg-primary/10 rounded-lg flex items-center justify-center">
            <BarChart3 className="h-24 w-24 text-primary" />
          </div>
        </motion.div>

        <motion.div variants={fadeInUp} className="space-y-6">
          <Card className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <ClipboardCheck className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Bookkeeping & Financial Records</h3>
                <p className="text-muted-foreground">
                  Comprehensive bookkeeping services including accounts payable, accounts receivable, bank
                  reconciliations, and financial statement preparation.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Calculator className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Tax Planning & Compliance</h3>
                <p className="text-muted-foreground">
                  Strategic tax planning, preparation, and filing services for businesses of all sizes, ensuring
                  compliance while minimizing tax liabilities.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Regulatory Compliance</h3>
                <p className="text-muted-foreground">
                  Assistance with statutory filings, regulatory reporting, and compliance with industry-specific
                  requirements to avoid penalties and maintain good standing.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </motion.div>

      <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">Key Benefits</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-3">Accuracy & Reliability</h3>
            <p className="text-muted-foreground">
              Ensure your financial records are accurate, complete, and maintained according to accounting standards.
            </p>
          </Card>

          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-3">Tax Optimization</h3>
            <p className="text-muted-foreground">
              Strategic tax planning to minimize liabilities while ensuring full compliance with tax laws and
              regulations.
            </p>
          </Card>

          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-3">Peace of Mind</h3>
            <p className="text-muted-foreground">
              Focus on running your business while we handle the complexities of accounting, tax, and regulatory
              compliance.
            </p>
          </Card>
        </div>
      </motion.div>
    </div>
  )
}
