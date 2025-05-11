import type React from "react"
import Link from "next/link"
import Image from "next/image"
import { ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ServiceLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/#home" className="flex items-center gap-2">
            <Image src="/assets/logo.png" alt="StaticFlow Logo" width={32} height={32} className="h-8 w-auto" />
            <span className="text-xl font-bold">StaticFlow</span>
          </Link>
          <Button variant="outline" size="sm" asChild>
            <Link href="/#home">
              <ChevronLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </div>
      </header>
      <main>{children}</main>
    </div>
  )
}
