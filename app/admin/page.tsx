"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { RefreshCw, Download, Database, HardDrive, AlertCircle, CheckCircle } from "lucide-react"

interface Submission {
  id: string
  name: string
  email: string
  service: string
  message: string
  created_at: string
  status: string
  source: string
}

interface AdminData {
  success: boolean
  data: Submission[]
  total: number
  sources: {
    memory: number
    supabase: number
    unique: number
  }
  supabaseStatus?: string
  supabaseError?: string
  error?: string
}

export default function AdminPage() {
  const [data, setData] = useState<AdminData | null>(null)
  const [loading, setLoading] = useState(true)
  const [testingConnection, setTestingConnection] = useState(false)
  const [connectionTest, setConnectionTest] = useState<any>(null)

  const fetchSubmissions = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/contact")
      const result = await response.json()
      setData(result)
    } catch (error) {
      console.error("Error fetching submissions:", error)
    } finally {
      setLoading(false)
    }
  }

  const testSupabaseConnection = async () => {
    try {
      setTestingConnection(true)
      const response = await fetch("/api/test-supabase-connection")
      const result = await response.json()
      setConnectionTest(result)
    } catch (error) {
      console.error("Error testing connection:", error)
      setConnectionTest({ success: false, error: "Failed to test connection" })
    } finally {
      setTestingConnection(false)
    }
  }

  const exportToCSV = () => {
    if (!data?.data) return

    const headers = ["Name", "Email", "Service", "Message", "Status", "Created At", "Source"]
    const csvContent = [
      headers.join(","),
      ...data.data.map((submission) =>
        [
          `"${submission.name}"`,
          `"${submission.email}"`,
          `"${submission.service}"`,
          `"${submission.message?.replace(/"/g, '""') || ""}"`,
          `"${submission.status}"`,
          `"${new Date(submission.created_at).toLocaleString()}"`,
          `"${submission.source}"`,
        ].join(","),
      ),
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `contact-submissions-${new Date().toISOString().split("T")[0]}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)
  }

  useEffect(() => {
    fetchSubmissions()
    const interval = setInterval(fetchSubmissions, 30000) // Auto-refresh every 30 seconds
    return () => clearInterval(interval)
  }, [])

  const getSourceIcon = (source: string) => {
    switch (source) {
      case "supabase":
        return <Database className="h-4 w-4" />
      case "memory":
        return <HardDrive className="h-4 w-4" />
      default:
        return <AlertCircle className="h-4 w-4" />
    }
  }

  const getSourceColor = (source: string) => {
    switch (source) {
      case "supabase":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "memory":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
      case "sample":
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
      default:
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
      case "contacted":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "closed":
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
      default:
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
    }
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Contact Form Submissions</h1>
          <p className="text-muted-foreground">Manage and view all contact form submissions</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={testSupabaseConnection} disabled={testingConnection} variant="outline">
            {testingConnection ? (
              <RefreshCw className="h-4 w-4 animate-spin mr-2" />
            ) : (
              <Database className="h-4 w-4 mr-2" />
            )}
            Test Supabase
          </Button>
          <Button onClick={fetchSubmissions} disabled={loading} variant="outline">
            {loading ? <RefreshCw className="h-4 w-4 animate-spin mr-2" /> : <RefreshCw className="h-4 w-4 mr-2" />}
            Refresh
          </Button>
          <Button onClick={exportToCSV} disabled={!data?.data?.length}>
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
        </div>
      </div>

      {/* Connection Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Submissions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data?.total || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Supabase Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              {data?.supabaseStatus === "connected" ? (
                <>
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-green-600">Connected</span>
                </>
              ) : (
                <>
                  <AlertCircle className="h-4 w-4 text-red-500" />
                  <span className="text-red-600">Disconnected</span>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Data Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm space-y-1">
              <div>Memory: {data?.sources?.memory || 0}</div>
              <div>Supabase: {data?.sources?.supabase || 0}</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Connection Test Results */}
      {connectionTest && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {connectionTest.success ? (
                <CheckCircle className="h-5 w-5 text-green-500" />
              ) : (
                <AlertCircle className="h-5 w-5 text-red-500" />
              )}
              Supabase Connection Test
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className={connectionTest.success ? "text-green-600" : "text-red-600"}>{connectionTest.message}</p>
              {connectionTest.envCheck && (
                <div className="text-sm">
                  <p className="font-medium">Environment Variables:</p>
                  <ul className="list-disc list-inside ml-4">
                    <li>SUPABASE_URL: {connectionTest.envCheck.NEXT_PUBLIC_SUPABASE_URL ? "✓" : "✗"}</li>
                    <li>ANON_KEY: {connectionTest.envCheck.NEXT_PUBLIC_SUPABASE_ANON_KEY ? "✓" : "✗"}</li>
                    <li>SERVICE_KEY: {connectionTest.envCheck.SUPABASE_SERVICE_ROLE_KEY ? "✓" : "✗"}</li>
                  </ul>
                </div>
              )}
              {connectionTest.error && <p className="text-red-600 text-sm">Error: {connectionTest.error}</p>}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Submissions List */}
      <div className="space-y-4">
        {loading ? (
          <div className="text-center py-8">
            <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4" />
            <p>Loading submissions...</p>
          </div>
        ) : data?.data?.length ? (
          data.data.map((submission) => (
            <Card key={submission.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{submission.name}</CardTitle>
                    <CardDescription>{submission.email}</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Badge className={getSourceColor(submission.source)}>
                      <div className="flex items-center gap-1">
                        {getSourceIcon(submission.source)}
                        {submission.source}
                      </div>
                    </Badge>
                    <Badge className={getStatusColor(submission.status)}>{submission.status}</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div>
                    <span className="font-medium">Service:</span> {submission.service}
                  </div>
                  {submission.message && (
                    <div>
                      <span className="font-medium">Message:</span>
                      <p className="mt-1 text-sm text-muted-foreground">{submission.message}</p>
                    </div>
                  )}
                  <div className="text-sm text-muted-foreground">
                    Submitted: {new Date(submission.created_at).toLocaleString()}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card>
            <CardContent className="text-center py-8">
              <p>No submissions found.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
