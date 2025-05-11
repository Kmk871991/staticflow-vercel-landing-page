"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Linkedin, Twitter } from "lucide-react"

// Define team member types
type TeamMember = {
  name: string
  title: string
  description: string
  image: string
  featured?: boolean
  socialLinks?: {
    linkedin?: string
    twitter?: string
  }
}

// Combined team data
const teamMembers: TeamMember[] = [
  // Featured members (first row)
  {
    name: "K. Ramanathan (Ram)",
    title: "Founder & CEO",
    description:
      "With over 35 years of financial leadership, Ram brings deep expertise in finance, accounting, secretarial matters, and fund accounting. A Commerce graduate and MS in Accounting, he has held senior positions at Sparr Equipments, ICICI Ventures, and WestBridge Capital / Sequoia Capital India.",
    image: "/team/leadership/ram.png",
    featured: true,
    socialLinks: {
      linkedin: "#",
      twitter: "#",
    },
  },
  {
    name: "R. Gopalakrishnan",
    title: "Managing Partner",
    description:
      "Finance & Compliance A commerce graduate and CA Finalist, Gopal oversees all finance and compliance functions, bringing precision and regulatory clarity to our operations.",
    image: "/team/leadership/gopal.png",
    featured: true,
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
    image: "/team/leadership/karthik.png",
    featured: true,
    socialLinks: {
      linkedin: "#",
    },
  },
  // Second row members
  {
    name: "Pramod B. R.",
    title: "Lead – VC/PE Strategy & M&A",
    description:
      "Pramod leads the VC/PE, strategy consulting, MIS, Investor reporting & FP&A practice in the firm. He has previously worked with Zolostays as a core part of the investor relations & FP&A team.",
    image: "/team/members/pramod.png",
    socialLinks: {
      linkedin: "#",
    },
  },
  {
    name: "Karthik Prabhu",
    title: "M&A Specialist & CFO Services",
    description:
      "Karthik Prabhu is a CA, cleared CFA Level 1 & has 3+ years of experience in Corporate & Personal Finance, and Indirect & Direct Taxes. He has previously worked with BDO India LLP and Catamaran Ventures LLP.",
    image: "/team/members/karthik-p.png",
    socialLinks: {
      linkedin: "#",
    },
  },
  {
    name: "Sunder Ramdas",
    title: "Head – Fund Accounting & Virtual CFO Services",
    description:
      "Sunder Ramdas is a graduate in Commerce, holds a Master's degree in Financial Management - MBA Finance from NMIMS and is also a member of The Institute of Cost Accountants of India (ACMA).",
    image: "/team/members/sunder.png",
    socialLinks: {
      linkedin: "#",
    },
  },
  {
    name: "K. Prajwal",
    title: "Finance & Compliance Analyst",
    description:
      "K Prajwal is a graduate in commerce and is pursuing CA final at the Institute of Chartered Accountants of India. He oversees the Finance, accounting and compliance for the clients.",
    image: "/team/members/prajwal.png",
    socialLinks: {
      linkedin: "#",
    },
  },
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

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

export default function TeamSection() {
  const [mounted, setMounted] = useState(false)
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({})

  // Ensure client-side rendering is complete before showing content
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  // Filter featured members (first row) and regular members (second row)
  const featuredMembers = teamMembers.filter((member) => member.featured)
  const regularMembers = teamMembers.filter((member) => !member.featured)

  // Handle image error by setting a flag for that specific image
  const handleImageError = (imagePath: string) => {
    setImageErrors((prev) => ({
      ...prev,
      [imagePath]: true,
    }))
    console.log(`Failed to load image: ${imagePath}`)
  }

  // Get image source with fallback to placeholder if there was an error
  const getImageSrc = (imagePath: string) => {
    if (imageErrors[imagePath]) {
      return `/placeholder.svg?height=300&width=400&query=professional`
    }
    return imagePath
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

        {/* Featured Members (First Row) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="mb-12"
        >
          <h3 className="text-xl font-semibold mb-6 text-center md:text-left">Leadership</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredMembers.map((member, index) => (
              <motion.div key={`featured-${index}`} variants={fadeInUp}>
                <Card className="h-full overflow-hidden">
                  <div className="aspect-[4/3] relative">
                    <Image
                      src={getImageSrc(member.image) || "/placeholder.svg"}
                      alt={`${member.name} - ${member.title}`}
                      className="object-cover w-full h-full"
                      width={400}
                      height={300}
                      priority
                      onError={() => handleImageError(member.image)}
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
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Regular Members (Second Row) */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
          <h3 className="text-xl font-semibold mb-6 text-center md:text-left">Team Members</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {regularMembers.map((member, index) => (
              <motion.div key={`regular-${index}`} variants={fadeInUp}>
                <Card className="h-full overflow-hidden">
                  <div className="aspect-[4/3] relative">
                    <Image
                      src={getImageSrc(member.image) || "/placeholder.svg"}
                      alt={`${member.name} - ${member.title}`}
                      className="object-cover w-full h-full"
                      width={400}
                      height={300}
                      onError={() => handleImageError(member.image)}
                    />
                  </div>
                  <CardHeader className="p-4">
                    <CardTitle className="text-lg">{member.name}</CardTitle>
                    <CardDescription className="text-sm">{member.title}</CardDescription>
                  </CardHeader>
                  <CardContent className="p-4 pt-0">
                    <p className="text-xs text-muted-foreground mb-3 line-clamp-3">{member.description}</p>
                    <div className="flex space-x-3">
                      {member.socialLinks?.linkedin && (
                        <a href={member.socialLinks.linkedin} className="text-muted-foreground hover:text-primary">
                          <Linkedin className="h-4 w-4" />
                          <span className="sr-only">LinkedIn</span>
                        </a>
                      )}
                      {member.socialLinks?.twitter && (
                        <a href={member.socialLinks.twitter} className="text-muted-foreground hover:text-primary">
                          <Twitter className="h-4 w-4" />
                          <span className="sr-only">Twitter</span>
                        </a>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
