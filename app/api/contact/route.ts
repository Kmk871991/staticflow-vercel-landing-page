import { NextResponse } from "next/server"
import { createServerSupabaseClient } from "@/lib/supabase-client"

// In-memory storage as fallback
const submissions: Array<{
  id: string
  name: string
  email: string
  service: string
  message: string
  created_at: string
  status: string
  source: string
}> = []

// Initialize with sample data
if (submissions.length === 0) {
  submissions.push(
    {
      id: "sample-1",
      name: "John Doe",
      email: "john@example.com",
      service: "fundraising",
      message: "Interested in Series A funding for my tech startup",
      created_at: new Date().toISOString(),
      status: "new",
      source: "sample",
    },
    {
      id: "sample-2",
      name: "Jane Smith",
      email: "jane@example.com",
      service: "cfo",
      message: "Need virtual CFO services for financial planning",
      created_at: new Date(Date.now() - 3600000).toISOString(),
      status: "new",
      source: "sample",
    },
  )
}

async function saveToSupabase(submissionData: any) {
  try {
    console.log("Attempting to save to Supabase...")

    const supabase = createServerSupabaseClient()

    const { data, error } = await supabase
      .from("contact_submissions")
      .insert([
        {
          name: submissionData.name,
          email: submissionData.email,
          service: submissionData.service,
          message: submissionData.message,
          status: "new",
        },
      ])
      .select()
      .single()

    if (error) {
      console.error("Supabase insert error:", error)
      return { success: false, error: error.message }
    }

    console.log("Successfully saved to Supabase:", data)
    return { success: true, data }
  } catch (error) {
    console.error("Supabase save error:", error)
    return { success: false, error: error instanceof Error ? error.message : "Unknown error" }
  }
}

async function getFromSupabase() {
  try {
    console.log("Fetching from Supabase...")

    const supabase = createServerSupabaseClient()

    const { data, error } = await supabase
      .from("contact_submissions")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) {
      console.error("Supabase fetch error:", error)
      return { success: false, error: error.message }
    }

    console.log("Successfully fetched from Supabase:", data?.length || 0, "records")
    return { success: true, data: data || [] }
  } catch (error) {
    console.error("Supabase fetch error:", error)
    return { success: false, error: error instanceof Error ? error.message : "Unknown error" }
  }
}

export async function POST(request: Request) {
  console.log("Contact form submission received")

  try {
    const body = await request.json()
    const { name, email, service, message } = body

    console.log("Form data:", { name, email, service, message: message ? "provided" : "empty" })

    // Validate required fields
    if (!name?.trim() || !email?.trim() || !service?.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Please fill in all required fields",
        },
        { status: 400 },
      )
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email.trim())) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email address",
        },
        { status: 400 },
      )
    }

    // Create submission object
    const submissionData = {
      id: `sub_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      service: service.trim(),
      message: message?.trim() || "",
      created_at: new Date().toISOString(),
      status: "new",
      source: "memory",
    }

    // Always save to in-memory storage first (guaranteed to work)
    submissions.unshift(submissionData)
    console.log("Saved to in-memory storage. Total submissions:", submissions.length)

    // Try to save to Supabase
    const supabaseResult = await saveToSupabase(submissionData)
    if (supabaseResult.success) {
      submissionData.source = "supabase"
      console.log("Also saved to Supabase successfully")
    } else {
      console.log("Supabase save failed, but in-memory save succeeded:", supabaseResult.error)
    }

    // Always return success since we saved to in-memory storage
    return NextResponse.json({
      success: true,
      message: "Your consultation request has been submitted successfully. We will contact you shortly.",
      id: submissionData.id,
      supabaseStatus: supabaseResult.success ? "saved" : "failed",
    })
  } catch (error) {
    console.error("Error processing form submission:", error)

    return NextResponse.json(
      {
        success: false,
        message: "An error occurred while submitting your request. Please try again.",
      },
      { status: 500 },
    )
  }
}

export async function GET() {
  try {
    console.log("Admin requesting submissions...")

    // Get from Supabase
    const supabaseResult = await getFromSupabase()
    let supabaseSubmissions: any[] = []

    if (supabaseResult.success) {
      supabaseSubmissions = supabaseResult.data.map((item: any) => ({
        ...item,
        source: "supabase",
      }))
    }

    // Combine with in-memory submissions
    const allSubmissions = [...submissions, ...supabaseSubmissions]

    // Remove duplicates based on email and name
    const uniqueSubmissions = allSubmissions.filter(
      (submission, index, self) =>
        index === self.findIndex((s) => s.email === submission.email && s.name === submission.name),
    )

    // Sort by created_at descending
    const sortedSubmissions = uniqueSubmissions.sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    )

    return NextResponse.json({
      success: true,
      data: sortedSubmissions,
      total: sortedSubmissions.length,
      sources: {
        memory: submissions.length,
        supabase: supabaseSubmissions.length,
        unique: sortedSubmissions.length,
      },
      supabaseStatus: supabaseResult.success ? "connected" : "failed",
      supabaseError: supabaseResult.success ? null : supabaseResult.error,
    })
  } catch (error) {
    console.error("Error fetching submissions:", error)

    // Always return at least the in-memory submissions
    return NextResponse.json({
      success: true,
      data: submissions,
      total: submissions.length,
      sources: {
        memory: submissions.length,
        supabase: 0,
        unique: submissions.length,
      },
      supabaseStatus: "error",
      error: error instanceof Error ? error.message : "Unknown error",
    })
  }
}
