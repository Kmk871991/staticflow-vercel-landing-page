import { createClient } from "@supabase/supabase-js"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  console.log("Supabase contact form API called")

  try {
    const body = await request.json()
    const { name, email, service, message } = body

    console.log("Form data received:", { name, email, service, message: message ? "provided" : "empty" })

    // Validate form data
    if (!name || !email || !service) {
      console.log("Validation failed: missing required fields")
      return NextResponse.json(
        {
          success: false,
          message: "Please fill in all required fields",
        },
        { status: 400 },
      )
    }

    // Check environment variables
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

    if (!supabaseUrl || !supabaseServiceKey) {
      console.error("Missing Supabase environment variables")
      console.error("SUPABASE_URL exists:", !!supabaseUrl)
      console.error("SUPABASE_SERVICE_ROLE_KEY exists:", !!supabaseServiceKey)
      return NextResponse.json(
        {
          success: false,
          message: "Server configuration error. Please contact support.",
        },
        { status: 500 },
      )
    }

    console.log("Initializing Supabase client...")
    const supabase = createClient(supabaseUrl, supabaseServiceKey)

    // Insert data into Supabase
    console.log("Inserting data into Supabase...")
    const { data, error } = await supabase
      .from("contact_submissions")
      .insert([
        {
          name,
          email,
          service,
          message: message || "",
          status: "new",
        },
      ])
      .select()

    if (error) {
      console.error("Supabase error:", error)
      return NextResponse.json(
        {
          success: false,
          message: "Failed to submit form. Please try again later.",
          error: error.message,
        },
        { status: 500 },
      )
    }

    console.log("Data inserted successfully:", data)

    // Return success
    return NextResponse.json({
      success: true,
      message: "Your consultation request has been submitted successfully. We will contact you shortly.",
      data: data,
    })
  } catch (error) {
    console.error("Error in contact form submission:", error)
    return NextResponse.json(
      {
        success: false,
        message: "An unexpected error occurred. Please try again.",
      },
      { status: 500 },
    )
  }
}

// GET endpoint to retrieve submissions for admin page
export async function GET() {
  try {
    console.log("Admin requesting submissions from Supabase...")

    // Check environment variables
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

    if (!supabaseUrl || !supabaseServiceKey) {
      console.error("Missing Supabase environment variables")
      return NextResponse.json(
        {
          success: false,
          message: "Server configuration error",
        },
        { status: 500 },
      )
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey)

    // Fetch submissions from Supabase
    const { data, error } = await supabase
      .from("contact_submissions")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) {
      console.error("Supabase error:", error)
      return NextResponse.json(
        {
          success: false,
          message: "Failed to fetch submissions",
          error: error.message,
        },
        { status: 500 },
      )
    }

    console.log("Submissions fetched successfully:", data?.length || 0)

    return NextResponse.json({
      success: true,
      data: data || [],
    })
  } catch (error) {
    console.error("Error fetching submissions:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch submissions",
      },
      { status: 500 },
    )
  }
}
