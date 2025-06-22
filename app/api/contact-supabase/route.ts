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
      return NextResponse.json(
        {
          success: false,
          message: "Server configuration error. Please contact support.",
        },
        { status: 500 },
      )
    }

    console.log("Initializing Supabase client...")

    // Create Supabase client with explicit configuration
    const supabase = createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
      global: {
        headers: {
          "Content-Type": "application/json",
        },
      },
    })

    // Prepare the data to insert
    const insertData = {
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      service: String(service).trim(),
      message: message ? String(message).trim() : null,
      status: "new",
      created_at: new Date().toISOString(),
    }

    console.log("Attempting to insert data:", insertData)

    // Try to insert data with detailed error handling
    try {
      const { data, error } = await supabase.from("contact_submissions").insert(insertData).select().single()

      if (error) {
        console.error("Supabase insert error details:", {
          message: error.message,
          details: error.details,
          hint: error.hint,
          code: error.code,
        })

        // Handle specific error cases
        if (error.code === "PGRST116") {
          return NextResponse.json(
            {
              success: false,
              message: "Database table not found. Please contact support.",
            },
            { status: 500 },
          )
        }

        if (error.code === "42P01") {
          return NextResponse.json(
            {
              success: false,
              message: "Database table does not exist. Please contact support.",
            },
            { status: 500 },
          )
        }

        if (error.message.includes("permission")) {
          return NextResponse.json(
            {
              success: false,
              message: "Database permission error. Please contact support.",
            },
            { status: 500 },
          )
        }

        // Generic error response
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

      return NextResponse.json({
        success: true,
        message: "Your consultation request has been submitted successfully. We will contact you shortly.",
      })
    } catch (supabaseError) {
      console.error("Supabase operation failed:", supabaseError)

      // If it's a JSON parsing error from Supabase
      if (supabaseError instanceof SyntaxError && supabaseError.message.includes("JSON")) {
        console.error("Supabase returned invalid JSON response")
        return NextResponse.json(
          {
            success: false,
            message: "Database service temporarily unavailable. Please try again later.",
          },
          { status: 503 },
        )
      }

      throw supabaseError
    }
  } catch (error) {
    console.error("Error in contact form submission:", error)

    // Handle JSON parsing errors from request
    if (error instanceof SyntaxError && error.message.includes("JSON")) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid request format. Please try again.",
        },
        { status: 400 },
      )
    }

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

    const supabase = createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    })

    const { data, error } = await supabase
      .from("contact_submissions")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) {
      console.error("Supabase fetch error:", error)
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
