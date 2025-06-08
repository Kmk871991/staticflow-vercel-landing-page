"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, RefreshCw } from "lucide-react"
import Link from "next/link"
import { Logo } from "@/components/logo"

type ContactSubmission = {
  id: string
  name: string
  email: string
  service: string
  message: string
  created_at: string
  status: string
}

export default function AdminPage() {
  const [submissions, setSubmissions] = useState<ContactSubmission[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchSubmissions = async () => {
    setLoading(true)
    setError(null)

    try {
      console.log("Fetching submissions...")

      const response = await fetch("/api/contact-simple", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const result = await response.json()
      console.log("API response:", result)

      if (result.success) {
        setSubmissions(result.data || [])
        console.log("Submissions loaded:", result.data?.length || 0)
      } else {
        throw new Error(result.message || "Failed to fetch submissions")
      }
    } catch (err) {
      console.error("Error fetching submissions:", err)
      setError(err instanceof Error ? err.message : "Failed to load submissions. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchSubmissions()
  }, [])

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString)
      return new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(date)
    } catch {
      return "Invalid date"
    }
  }

  const getStatusBadgeClass = (status: string) => {
    switch (status.toLowerCase()) {
      case "new":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400"
      case "contacted":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400"
      case "resolved":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Logo />
          <Button variant="outline" size="sm" asChild>
            <Link href="/">
              <ChevronLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </div>
      </header>

      <main className="container py-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold">Contact Form Submissions</h1>
            <p className="text-muted-foreground">
              {loading ? "Loading..." : `${submissions.length} total submissions`}
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={fetchSubmissions} disabled={loading}>
            <RefreshCw className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-md bg-red-50 text-red-800 dark:bg-red-900/20 dark:text-red-400 border border-red-200 dark:border-red-800">
            <strong>Error:</strong> {error}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : submissions.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              <div className="mb-4">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2M4 13h2m13-8l-4 4m0 0l-4-4m4 4V3"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-medium mb-2">No submissions yet</h3>
              <p>When users submit the contact form, their submissions will appear here.</p>
              <Button variant="outline" className="mt-4" onClick={fetchSubmissions}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Check Again
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {submissions.map((submission) => (
              <Card key={submission.id}>
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-lg">{submission.name}</CardTitle>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadgeClass(submission.status)}`}
                    >
                      {submission.status}
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground flex flex-wrap gap-x-4 gap-y-1">
                    <span>📧 {submission.email}</span>
                    <span>🔧 {submission.service}</span>
                    <span>📅 {formatDate(submission.created_at)}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  {submission.message ? (
                    <div>
                      <h4 className="text-sm font-medium mb-1">Message:</h4>
                      <p className="text-sm text-muted-foreground">{submission.message}</p>
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground italic">No message provided</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Debug Information */}
        <Card className="mt-8 border-dashed">
          <CardHeader>
            <CardTitle className="text-sm">Debug Information</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            <p>API Endpoint: /api/contact-simple</p>
            <p>Storage: In-memory (resets on server restart)</p>
            <p>Last Updated: {new Date().toLocaleString()}</p>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
