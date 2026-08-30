"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

// Define team member types
type TeamMember = {
  name: string
  title: string
  description: string
  image: string
  featured?: boolean
}

// Combined team data - removed socialLinks property
const teamMembers: TeamMember[] = [
  // Featured members (first row)
  {
    name: "K. Ramanathan (Ram)",
    title: "Founder & CEO",
    description:
      "With over 35 years of financial leadership, Ram brings deep expertise in finance, accounting, secretarial matters, and fund accounting. A Commerce graduate and MS in Accounting, he has held senior positions at Sparr Equipments, ICICI Ventures, and WestBridge Capital / Sequoia Capital India.",
    image: "/team/leadership/ram.png",
    featured: true,
  },
  {
    name: "R. Gopalakrishnan",
    title: "Managing Partner",
    description:
      "Finance & Compliance A commerce graduate and CA Finalist, Gopal oversees all finance and compliance functions, bringing precision and regulatory clarity to our operations.",
    image: "/team/leadership/gopal.png",
    featured: true,
  },
  {
    name: "R. Karthik Muthukrishnan",
    title: "Managing Partner",
    description:
      "Design & IT An accomplished artist and designer with an advanced diploma in animation, Karthik leads our IT and design initiatives, ensuring impactful presentations and seamless digital infrastructure.",
    image: "/team/leadership/karthik.png",
    featured: true,
  },
  // Second row members
  {
    name: "Balaji Balaraman",
    title: "Senior Advisor",
    description:
      "Bala is a Chartered Accountant and CFA with 18+ years in investment banking and venture capital, having raised $100M+ in funds and executed $1B+ in M&A transactions. He has advised agri-tech, healthcare, and fintech companies through fundraising, M&A, and scale-up strategy. He currently serves as General Partner at Alyxis Venture Partners LLP, focused on Real Assets, Capital Markets, and Healthcare.",
    image: "/team/members/BalajiBalaraman.png",
  },
  {
    name: "Pramod B. R.",
    title: "Assistant Vice President - Investments",
    description:
      "With 8+ years of diverse corporate experience, Pramod leads fundraising, strategy consulting and FP&A practice. He managed Investor reporting, FP&A and a $50Mn fundraise at Zolostays. He previously co-built a multi-million-dollar business unit at Geodis US. He holds a master’s in mechanical engineering from University of Florida.",
    image: "/team/members/pramod.png",
  },
  {
    name: "Karthik Prabhu",
    title: "Assistant Vice President - Investments",
    description:
      "Karthik Prabhu is a CA, cleared CFA Level 2 & has 3+ years of experience in Corporate & Personal Finance, and Indirect & Direct Taxes. He has previously worked with BDO India LLP and Catamaran Ventures LLP.",
    image: "/team/members/karthik-p.png",
  },
  
  {
    name: "K. Prajwal",
    title: "Manager - Finance & Accounts",
    description:
      "K Prajwal is a graduate in commerce and has completed CA final at the Institute of Chartered Accountants of India. He oversees the Finance, accounting and compliance for the clients.",
    image: "/team/members/prajwal.png",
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
      // Use a simple placeholder instead of a dynamic one
      return `/placeholder.svg`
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
                      unoptimized
                      onError={() => handleImageError(member.image)}
                    />
                  </div>
                  <CardHeader>
                    <CardTitle>{member.name}</CardTitle>
                    <CardDescription>{member.title}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{member.description}</p>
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
                <Card className="h-full min-h-[320px] overflow-hidden">
                  <div className="aspect-[4/3] relative">
                    <Image
                      src={getImageSrc(member.image) || "/placeholder.svg"}
                      alt={`${member.name} - ${member.title}`}
                      className="object-cover w-full h-full"
                      width={400}
                      height={300}
                      onError={() => handleImageError(member.image)}
                      unoptimized
                    />
                  </div>
                  <CardHeader className="p-4">
                    <CardTitle className="text-lg">{member.name}</CardTitle>
                    <CardDescription className="text-sm">{member.title}</CardDescription>
                  </CardHeader>
                  <CardContent className="p-4 pt-0">
                    <p className="text-xs text-muted-foreground">{member.description}</p>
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
