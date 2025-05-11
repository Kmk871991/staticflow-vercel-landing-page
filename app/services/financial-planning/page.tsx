"use client"

import { motion } from "framer-motion"
import { LineChart, TrendingUp, BarChart, PieChart } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function FinancialPlanningPage() {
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
            <LineChart className="h-8 w-8" />
          </div>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6">
          Financial Planning & Analysis
        </h1>
        <p className="text-lg text-muted-foreground">
          Strategic financial planning, budgeting, and analysis to drive informed decision-making and business growth.
        </p>
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16"
      >
        <motion.div variants={fadeInUp} className="bg-background rounded-lg p-6 shadow-sm border">
          <h2 className="text-2xl font-bold mb-4">Strategic Financial Planning</h2>
          <p className="text-muted-foreground mb-6">
            Our financial planning services help businesses develop comprehensive roadmaps for achieving their
            short-term and long-term financial goals. We combine industry expertise with data-driven insights to create
            strategies that optimize resource allocation, improve profitability, and drive sustainable growth.
          </p>
          <div className="w-full h-64 bg-primary/10 rounded-lg flex items-center justify-center">
            <LineChart className="h-24 w-24 text-primary" />
          </div>
        </motion.div>

        <motion.div variants={fadeInUp} className="space-y-6">
          <Card className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <TrendingUp className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Financial Forecasting & Modeling</h3>
                <p className="text-muted-foreground">
                  Develop accurate financial projections and sophisticated models to anticipate future performance,
                  evaluate scenarios, and support strategic decision-making.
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
                <h3 className="text-xl font-semibold mb-2">Budget Development & Management</h3>
                <p className="text-muted-foreground">
                  Create comprehensive budgets aligned with your business objectives, implement effective monitoring
                  systems, and provide regular variance analysis to keep your finances on track.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <PieChart className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Cash Flow Optimization</h3>
                <p className="text-muted-foreground">
                  Implement strategies to improve cash flow management, optimize working capital, and ensure your
                  business maintains adequate liquidity to support operations and growth initiatives.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </motion.div>

      <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">Our Financial Planning Approach</h2>
        <div className="grid md:grid-cols-4 gap-6">
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-3">Analyze</h3>
            <p className="text-muted-foreground">
              Comprehensive assessment of your current financial position, historical performance, and industry
              benchmarks.
            </p>
          </Card>

          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-3">Strategize</h3>
            <p className="text-muted-foreground">
              Develop tailored financial strategies aligned with your business goals and market conditions.
            </p>
          </Card>

          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-3">Implement</h3>
            <p className="text-muted-foreground">
              Execute financial plans with clear metrics, milestones, and accountability frameworks.
            </p>
          </Card>

          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-3">Monitor & Adjust</h3>
            <p className="text-muted-foreground">
              Continuous tracking of performance against targets with regular reviews and strategy refinements.
            </p>
          </Card>
        </div>
      </motion.div>
    </div>
  )
}
