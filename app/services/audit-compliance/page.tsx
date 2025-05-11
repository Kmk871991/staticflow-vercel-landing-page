"use client"

import { motion } from "framer-motion"
import { Shield, ChevronRight, FileCheck, AlertTriangle, Lock } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function AuditCompliancePage() {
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
            <Shield className="h-8 w-8" />
          </div>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6">
          Audit Support & Compliance Management
        </h1>
        <p className="text-lg text-muted-foreground">
          Comprehensive audit preparation and compliance management to ensure your business meets all regulatory
          requirements.
        </p>
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16"
      >
        <motion.div variants={fadeInUp} className="bg-background rounded-lg p-6 shadow-sm border">
          <h2 className="text-2xl font-bold mb-4">Proactive Compliance Management</h2>
          <p className="text-muted-foreground mb-6">
            Our audit and compliance services help businesses navigate complex regulatory environments with confidence.
            We take a proactive approach to compliance management, identifying potential issues before they become
            problems and implementing robust systems to ensure ongoing adherence to all applicable regulations.
          </p>
          <div className="w-full h-64 bg-primary/10 rounded-lg flex items-center justify-center">
            <Shield className="h-24 w-24 text-primary" />
          </div>
        </motion.div>

        <motion.div variants={fadeInUp} className="space-y-6">
          <Card className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <FileCheck className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Audit Preparation & Support</h3>
                <p className="text-muted-foreground">
                  Comprehensive preparation for internal and external audits, including documentation organization,
                  process reviews, and representation during audit proceedings.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Regulatory Compliance Monitoring</h3>
                <p className="text-muted-foreground">
                  Ongoing monitoring of regulatory changes and requirements, with timely updates and implementation
                  support to ensure continuous compliance.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Lock className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Risk Assessment & Management</h3>
                <p className="text-muted-foreground">
                  Identification, evaluation, and mitigation of compliance risks through comprehensive risk assessments
                  and tailored control frameworks.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </motion.div>

      <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">Compliance Areas We Cover</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-3">Financial Compliance</h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Financial reporting standards (IFRS, GAAP)</span>
              </li>
              <li className="flex items-start gap-2">
                <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Tax compliance and reporting</span>
              </li>
              <li className="flex items-start gap-2">
                <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Internal controls and SOX compliance</span>
              </li>
            </ul>
          </Card>

          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-3">Industry-Specific Compliance</h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Financial services regulations (SEBI, RBI)</span>
              </li>
              <li className="flex items-start gap-2">
                <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Healthcare compliance (HIPAA)</span>
              </li>
              <li className="flex items-start gap-2">
                <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Data protection and privacy regulations</span>
              </li>
            </ul>
          </Card>
        </div>
      </motion.div>
    </div>
  )
}
