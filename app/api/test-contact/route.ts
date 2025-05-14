import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

export async function GET() {
  try {
    // Check environment variables
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

    // Log environment variables (without exposing full keys)
    console.log("Environment check:", {
      hasUrl: !!supabaseUrl,
      urlPrefix: supabaseUrl?.substring(0, 10),
      hasKey: !!supabaseServiceKey,
      keyLength: supabaseServiceKey?.length,
    })

    if (!supabaseUrl || !supabaseServiceKey) {
      return NextResponse.json(
        {
          success: false,
          message: "Missing Supabase environment variables",
          details: {
            hasUrl: !!supabaseUrl,
            hasKey: !!supabaseServiceKey,
          },
        },
        { status: 500 },
      )
    }

    // Initialize Supabase client with error handling
    let supabase
    try {
      supabase = createClient(supabaseUrl, supabaseServiceKey)
      console.log("Supabase client initialized")
    } catch (initError) {
      console.error("Supabase client initialization error:", initError)
      return NextResponse.json(
        {
          success: false,
          message: "Failed to initialize Supabase client",
          error: initError instanceof Error ? initError.message : String(initError),
        },
        { status: 500 },
      )
    }

    // First, check if the table exists by querying it
    try {
      const { data: tableCheck, error: tableError } = await supabase.from("contact_submissions").select("id").limit(1)

      if (tableError) {
        console.error("Table check error:", tableError)
        return NextResponse.json(
          {
            success: false,
            message: "Error checking contact_submissions table",
            error: tableError.message,
            details: tableError,
          },
          { status: 500 },
        )
      }

      console.log("Table check successful")
    } catch (tableCheckError) {
      console.error("Exception during table check:", tableCheckError)
      return NextResponse.json(
        {
          success: false,
          message: "Exception while checking table",
          error: tableCheckError instanceof Error ? tableCheckError.message : String(tableCheckError),
        },
        { status: 500 },
      )
    }

    // Test connection by inserting a test record
    try {
      console.log("Attempting to insert test record...")
      const { data, error } = await supabase
        .from("contact_submissions")
        .insert([
          {
            name: "Test User",
            email: "test@example.com",
            service: "test",
            message: "This is a test submission from " + new Date().toISOString(),
            status: "test",
          },
        ])
        .select()

      if (error) {
        console.error("Insert error:", error)
        return NextResponse.json(
          {
            success: false,
            message: "Failed to insert test record",
            error: error.message,
            details: error,
          },
          { status: 500 },
        )
      }

      console.log("Test record inserted successfully:", data)
      return NextResponse.json({
        success: true,
        message: "Successfully connected to Supabase and inserted test record",
        data,
      })
    } catch (insertError) {
      console.error("Exception during insert:", insertError)
      return NextResponse.json(
        {
          success: false,
          message: "Exception while inserting test record",
          error: insertError instanceof Error ? insertError.message : String(insertError),
        },
        { status: 500 },
      )
    }
  } catch (error) {
    console.error("Global test error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Server error during test",
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    )
  }
}
