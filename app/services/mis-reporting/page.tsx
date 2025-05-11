"use client"

import { motion } from "framer-motion"
import { PieChart, ChevronRight, BarChart3, LineChart, BarChart } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function MISReportingPage() {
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
            <PieChart className="h-8 w-8" />
          </div>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6">
          MIS Reporting & Performance Tracking
        </h1>
        <p className="text-lg text-muted-foreground">
          Comprehensive management information systems and performance metrics to monitor and improve business
          operations.
        </p>
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16"
      >
        <motion.div variants={fadeInUp} className="bg-background rounded-lg p-6 shadow-sm border">
          <h2 className="text-2xl font-bold mb-4">Data-Driven Decision Making</h2>
          <p className="text-muted-foreground mb-6">
            Our MIS reporting services transform raw data into actionable insights, enabling you to make informed
            decisions quickly. We design and implement comprehensive reporting systems that provide real-time visibility
            into your business performance across all key metrics and dimensions.
          </p>
          <div className="w-full h-64 bg-primary/10 rounded-lg flex items-center justify-center">
            <PieChart className="h-24 w-24 text-primary" />
          </div>
        </motion.div>

        <motion.div variants={fadeInUp} className="space-y-6">
          <Card className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <BarChart3 className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">KPI Development & Tracking</h3>
                <p className="text-muted-foreground">
                  Identify and track the most relevant key performance indicators for your business, with customized
                  dashboards that highlight trends, anomalies, and opportunities.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <LineChart className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Custom Financial Dashboards</h3>
                <p className="text-muted-foreground">
                  Develop intuitive, visual dashboards that present complex financial data in an accessible format,
                  enabling quick understanding and action by stakeholders at all levels.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <BarChart className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Performance Analysis & Reporting</h3>
                <p className="text-muted-foreground">
                  Regular, in-depth analysis of business performance against targets, with actionable recommendations
                  for improvement and optimization across all areas of operations.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </motion.div>

      <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">Types of Reports We Provide</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-3">Financial Reports</h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Profit & Loss Statements</span>
              </li>
              <li className="flex items-start gap-2">
                <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Balance Sheets</span>
              </li>
              <li className="flex items-start gap-2">
                <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Cash Flow Statements</span>
              </li>
            </ul>
          </Card>

          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-3">Operational Reports</h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Sales Performance</span>
              </li>
              <li className="flex items-start gap-2">
                <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Inventory Management</span>
              </li>
              <li className="flex items-start gap-2">
                <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Production Efficiency</span>
              </li>
            </ul>
          </Card>

          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-3">Strategic Reports</h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Market Analysis</span>
              </li>
              <li className="flex items-start gap-2">
                <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Competitive Benchmarking</span>
              </li>
              <li className="flex items-start gap-2">
                <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Growth Opportunity Assessment</span>
              </li>
            </ul>
          </Card>
        </div>
      </motion.div>
    </div>
  )
}
