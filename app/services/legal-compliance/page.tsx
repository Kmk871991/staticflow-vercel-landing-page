"use client"

import { motion } from "framer-motion"
import { Shield, FileText, Scale, Lock } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function LegalCompliancePage() {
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
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6">Legal & Compliance Services</h1>
        <p className="text-lg text-muted-foreground">
          Comprehensive legal and compliance services to protect your business and ensure regulatory adherence in an
          increasingly complex regulatory environment.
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
            Our legal and compliance services help businesses navigate complex regulatory environments with confidence.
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
                <Scale className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Regulatory Compliance Assessment</h3>
                <p className="text-muted-foreground">
                  Comprehensive evaluation of your current compliance status, identification of gaps, and development of
                  tailored compliance programs to meet regulatory requirements.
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
                <h3 className="text-xl font-semibold mb-2">Contract Review & Negotiation</h3>
                <p className="text-muted-foreground">
                  Expert review, drafting, and negotiation of contracts and agreements to protect your interests and
                  minimize legal risks in business relationships.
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
                <h3 className="text-xl font-semibold mb-2">Intellectual Property Protection</h3>
                <p className="text-muted-foreground">
                  Strategic advice and implementation of measures to protect your intellectual property assets,
                  including trademarks, patents, copyrights, and trade secrets.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </motion.div>

      <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">Our Legal & Compliance Approach</h2>
        <div className="grid md:grid-cols-4 gap-6">
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-3">Assess</h3>
            <p className="text-muted-foreground">
              Thorough evaluation of your current legal and compliance status, identifying risks and opportunities for
              improvement.
            </p>
          </Card>

          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-3">Design</h3>
            <p className="text-muted-foreground">
              Development of tailored compliance programs and legal strategies aligned with your business objectives.
            </p>
          </Card>

          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-3">Implement</h3>
            <p className="text-muted-foreground">
              Execution of compliance programs, contract management systems, and legal risk mitigation strategies.
            </p>
          </Card>

          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-3">Monitor</h3>
            <p className="text-muted-foreground">
              Ongoing monitoring of regulatory changes, compliance performance, and emerging legal risks.
            </p>
          </Card>
        </div>
      </motion.div>
    </div>
  )
}
