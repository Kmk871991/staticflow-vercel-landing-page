"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { User, UserCheck, Briefcase, DollarSign, Linkedin, Twitter } from "lucide-react"

// Define team member types
type TeamMember = {
  name: string
  title: string
  description: string
  image: string
  socialLinks?: {
    linkedin?: string
    twitter?: string
  }
}

// Team data
const founderData: TeamMember = {
  name: "K. Ramanathan (Ram)",
  title: "Founder & CEO",
  description:
    "Founder & CEO With over 35 years of financial leadership, Ram brings deep expertise in finance, accounting, secretarial matters, and fund accounting. A Commerce graduate and MS in Accounting, he has held senior positions at Sparr Equipments, ICICI Ventures, and WestBridge Capital / Sequoia Capital India. He has built a robust network of 350+ VC/PE funds, family offices, and HNIs, and was instrumental in setting up a $150Mn SEBI Alternate Investment Fund. Ram currently advises companies in healthcare, ecommerce, and sportstech sectors.",
  image: "/executive-founder.png",
  socialLinks: {
    linkedin: "#",
    twitter: "#",
  },
}

const partnersData: TeamMember[] = [
  {
    name: "R. Gopalakrishnan",
    title: "Managing Partner",
    description:
      "Finance & Compliance A commerce graduate and CA Finalist, Gopal oversees all finance and compliance functions, bringing precision and regulatory clarity to our operations.",
    image: "/professional-female-financial-advisor.png",
    socialLinks: {
      linkedin: "#",
      twitter: "#",
    },
  },
  {
    name: "R. Karthik Muthukrishnan",
    title: "Managing Partner",
    description:
      "Design & IT An accomplished artist and designer with an advanced diploma in animation, Karthik leads our IT and design initiatives, ensuring impactful presentations and seamless digital infrastructure.",
    image: "/senior-partner-portrait.png",
    socialLinks: {
      linkedin: "#",
    },
  },
]

const investmentTeamData: TeamMember[] = [
  {
    name: "Pramod B. R.",
    title: "Lead – VC/PE Strategy & M&A",
    description:
      "Pramod leads the VC/PE, strategy consulting, MIS, Investor reporting & FP&A practice in the firm. He has previously worked with Zolostays as a core part of the investor relations & FP&A team. Prior to that, he worked in the US with Geodis logistics for 3 years. He holds a Master's in Mechanical Engineering.",
    image: "/investment-director-portrait.png",
    socialLinks: {
      linkedin: "#",
    },
  },
  {
    name: "Karthik Prabhu",
    title: "M&A Specialist & CFO Services",
    description:
      "Karthik Prabhu is a CA, cleared CFA Level 1 & has 3+ years of experience in Corporate & Personal Finance, and Indirect & Direct Taxes. He has previously worked with BDO India LLP and Catamaran Ventures LLP. He handles the M&A function at StaticFlow LLP and also assists in the shared CFO services and PE/VC Analysis.",
    image: "/ma-specialist-portrait.png",
    socialLinks: {
      linkedin: "#",
    },
  },
]

const financeTeamData: TeamMember[] = [
  {
    name: "Sunder Ramdas",
    title: "Head – Fund Accounting & Virtual CFO Services",
    description:
      "Sunder Ramdas is a graduate in Commerce, holds a Master's degree in Financial Management - MBA Finance from NMIMS and is also a member of The Institute of Cost Accountants of India (ACMA). He spearheads the Fund Accounting Division and guides the team in the Virtual CFO Services. Sunder was a senior member of the Finance team at WestBridge Capital India and Sequoia Capital India and has over 23 years of experience in the VC Industry.",
    image: "/fund-accounting-lead-portrait.png",
    socialLinks: {
      linkedin: "#",
    },
  },
  {
    name: "K. Prajwal",
    title: "Finance & Compliance Analyst",
    description:
      "K Prajwal is a graduate in commerce and is pursuing CA final at the Institute of Chartered Accountants of India. He oversees the Finance, accounting and compliance for the clients.",
    image: "/finance-compliance-portrait.png",
    socialLinks: {
      linkedin: "#",
    },
  },
]

// Tab type
type Tab = {
  id: string
  label: string
  icon: React.ReactNode
}

// Define tabs
const tabs: Tab[] = [
  { id: "founder", label: "Founder", icon: <User className="h-4 w-4 mr-2" /> },
  { id: "partners", label: "Partners", icon: <UserCheck className="h-4 w-4 mr-2" /> },
  { id: "investment", label: "Investment Team", icon: <Briefcase className="h-4 w-4 mr-2" /> },
  { id: "finance", label: "Finance Team", icon: <DollarSign className="h-4 w-4 mr-2" /> },
]

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}

export default function TeamSection() {
  // State for active tab
  const [activeTab, setActiveTab] = useState("founder")
  const [mounted, setMounted] = useState(false)

  // Ensure client-side rendering is complete before showing content
  useEffect(() => {
    setMounted(true)
  }, [])

  // Handle tab click
  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId)
  }

  // Render team member card
  const renderTeamMemberCard = (member: TeamMember, index: number) => (
    <Card className="overflow-hidden h-full" key={`member-${index}`}>
      <div className="aspect-[4/3] relative">
        <Image
          src={member.image || "/placeholder.svg"}
          alt={`${member.name} - ${member.title}`}
          className="object-cover w-full h-full"
          width={400}
          height={300}
          priority
        />
      </div>
      <CardHeader>
        <CardTitle>{member.name}</CardTitle>
        <CardDescription>{member.title}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">{member.description}</p>
        <div className="flex space-x-4">
          {member.socialLinks?.linkedin && (
            <a href={member.socialLinks.linkedin} className="text-muted-foreground hover:text-primary">
              <Linkedin className="h-5 w-5" />
              <span className="sr-only">LinkedIn</span>
            </a>
          )}
          {member.socialLinks?.twitter && (
            <a href={member.socialLinks.twitter} className="text-muted-foreground hover:text-primary">
              <Twitter className="h-5 w-5" />
              <span className="sr-only">Twitter</span>
            </a>
          )}
        </div>
      </CardContent>
    </Card>
  )

  // Render tab content based on active tab
  const renderTabContent = () => {
    if (!mounted) return null

    switch (activeTab) {
      case "founder":
        return (
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="relative aspect-[4/3] md:h-[400px]">
              <Image
                src={founderData.image || "/placeholder.svg"}
                alt={`${founderData.name} - ${founderData.title}`}
                className="object-cover rounded-lg"
                fill
                priority
              />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2">{founderData.name}</h3>
              <p className="text-primary font-medium mb-4">{founderData.title}</p>
              <p className="text-muted-foreground mb-6">{founderData.description}</p>
              <div className="flex space-x-4">
                {founderData.socialLinks?.linkedin && (
                  <a href={founderData.socialLinks.linkedin} className="text-muted-foreground hover:text-primary">
                    <Linkedin className="h-5 w-5" />
                    <span className="sr-only">LinkedIn</span>
                  </a>
                )}
                {founderData.socialLinks?.twitter && (
                  <a href={founderData.socialLinks.twitter} className="text-muted-foreground hover:text-primary">
                    <Twitter className="h-5 w-5" />
                    <span className="sr-only">Twitter</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        )
      case "partners":
        return (
          <div className="grid md:grid-cols-2 gap-8">
            {partnersData.map((partner, index) => renderTeamMemberCard(partner, index))}
          </div>
        )
      case "investment":
        return (
          <div className="grid md:grid-cols-2 gap-8">
            {investmentTeamData.map((member, index) => renderTeamMemberCard(member, index))}
          </div>
        )
      case "finance":
        return (
          <div className="grid md:grid-cols-2 gap-8">
            {financeTeamData.map((member, index) => renderTeamMemberCard(member, index))}
          </div>
        )
      default:
        return null
    }
  }

  return (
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
          {/* Custom Tab Navigation */}
          <div className="grid grid-cols-2 md:grid-cols-4 mb-8 w-full">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className={`flex items-center justify-center py-2 px-4 text-sm font-medium transition-colors ${
                  activeTab === tab.id ? "bg-primary text-white" : "bg-muted hover:bg-muted/80 text-foreground"
                }`}
                aria-selected={activeTab === tab.id}
                role="tab"
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="mt-6 bg-background rounded-lg border p-6">{renderTabContent()}</div>
        </motion.div>
      </div>
    </section>
  )
}
