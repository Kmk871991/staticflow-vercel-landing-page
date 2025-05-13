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

    // Just check if we can connect by getting the server timestamp
    try {
      const { data, error } = await supabase.rpc("get_timestamp")

      if (error) {
        // If the function doesn't exist, try a simple query instead
        const { data: tableData, error: tableError } = await supabase
          .from("contact_submissions")
          .select("count(*)", { count: "exact" })

        if (tableError) {
          return NextResponse.json(
            {
              success: false,
              message: "Failed to connect to Supabase",
              error: tableError.message,
            },
            { status: 500 },
          )
        }

        return NextResponse.json({
          success: true,
          message: "Successfully connected to Supabase",
          data: { count: tableData },
        })
      }

      return NextResponse.json({
        success: true,
        message: "Successfully connected to Supabase",
        timestamp: data,
      })
    } catch (queryError) {
      console.error("Query error:", queryError)
      return NextResponse.json(
        {
          success: false,
          message: "Error querying Supabase",
          error: queryError instanceof Error ? queryError.message : String(queryError),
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
