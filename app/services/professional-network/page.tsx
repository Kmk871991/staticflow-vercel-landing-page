"use client"

import { motion } from "framer-motion"
import { Users, Briefcase, Handshake } from "lucide-react"
import { Card } from "@/components/ui/card"
import { NetworkIcon } from "lucide-react"

export default function ProfessionalNetworkPage() {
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
            <Users className="h-8 w-8" />
          </div>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6">Network of Professionals</h1>
        <p className="text-lg text-muted-foreground">
          Access to our extensive network of industry experts, advisors, and service providers to accelerate your
          business growth and success.
        </p>
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16"
      >
        <motion.div variants={fadeInUp} className="bg-background rounded-lg p-6 shadow-sm border">
          <h2 className="text-2xl font-bold mb-4">The Power of Connections</h2>
          <p className="text-muted-foreground mb-6">
            At StaticFlow, we believe that the right connections can make all the difference in your business journey.
            Our carefully curated network of over 400 active investors, industry experts, and specialized service
            providers gives you access to the resources, knowledge, and opportunities that can accelerate your growth
            and help you overcome challenges.
          </p>
          <div className="w-full h-64 bg-primary/10 rounded-lg flex items-center justify-center">
            <NetworkIcon className="h-24 w-24 text-primary" />
          </div>
        </motion.div>

        <motion.div variants={fadeInUp} className="space-y-6">
          <Card className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Investor Network</h3>
                <p className="text-muted-foreground">
                  Connect with our network of over 400 active investors, including venture capital firms, angel
                  investors, private equity groups, and family offices across various industries and investment stages.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Briefcase className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Industry Experts</h3>
                <p className="text-muted-foreground">
                  Gain insights and guidance from our network of industry-specific advisors and consultants with deep
                  expertise in their respective fields, from technology to healthcare, finance to manufacturing.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Handshake className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Strategic Partnerships</h3>
                <p className="text-muted-foreground">
                  Discover and develop strategic partnership opportunities with complementary businesses, technology
                  providers, and service organizations to enhance your offerings and expand your market reach.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </motion.div>

      <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">How We Connect You</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-3">Targeted Introductions</h3>
            <p className="text-muted-foreground">
              We facilitate personalized introductions to specific individuals and organizations in our network based on
              your unique needs and objectives.
            </p>
          </Card>

          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-3">Networking Events</h3>
            <p className="text-muted-foreground">
              Access to exclusive events, roundtables, and forums where you can connect with potential investors,
              partners, and industry leaders.
            </p>
          </Card>

          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-3">Ongoing Relationship Management</h3>
            <p className="text-muted-foreground">
              We don't just make introductions—we help nurture and develop these relationships to ensure they deliver
              long-term value for your business.
            </p>
          </Card>
        </div>
      </motion.div>
    </div>
  )
}
