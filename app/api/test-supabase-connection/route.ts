import { NextResponse } from "next/server"
import { createServerSupabaseClient, testSupabaseConnection } from "@/lib/supabase-client"

export async function GET() {
  try {
    console.log("Testing Supabase connection...")

    // Check environment variables
    const envCheck = {
      NEXT_PUBLIC_SUPABASE_URL: !!process.env.NEXT_PUBLIC_SUPABASE_URL,
      NEXT_PUBLIC_SUPABASE_ANON_KEY: !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      SUPABASE_SERVICE_ROLE_KEY: !!process.env.SUPABASE_SERVICE_ROLE_KEY,
    }

    console.log("Environment variables check:", envCheck)

    if (
      !envCheck.NEXT_PUBLIC_SUPABASE_URL ||
      !envCheck.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
      !envCheck.SUPABASE_SERVICE_ROLE_KEY
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Missing required Supabase environment variables",
          envCheck,
        },
        { status: 500 },
      )
    }

    // Test basic connection
    const connectionTest = await testSupabaseConnection()

    if (!connectionTest.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Supabase connection failed",
          error: connectionTest.error,
          envCheck,
        },
        { status: 500 },
      )
    }

    // Test table operations
    const supabase = createServerSupabaseClient()

    // Test SELECT
    const { data: selectData, error: selectError } = await supabase.from("contact_submissions").select("*").limit(5)

    if (selectError) {
      return NextResponse.json(
        {
          success: false,
          message: "Failed to read from contact_submissions table",
          error: selectError.message,
          envCheck,
        },
        { status: 500 },
      )
    }

    // Test INSERT (and then DELETE to clean up)
    const testRecord = {
      name: "Test User",
      email: "test@example.com",
      service: "test",
      message: "This is a test submission",
      status: "test",
    }

    const { data: insertData, error: insertError } = await supabase
      .from("contact_submissions")
      .insert([testRecord])
      .select()
      .single()

    if (insertError) {
      return NextResponse.json(
        {
          success: false,
          message: "Failed to insert test record",
          error: insertError.message,
          envCheck,
          selectData: selectData?.length || 0,
        },
        { status: 500 },
      )
    }

    // Clean up test record
    if (insertData?.id) {
      await supabase.from("contact_submissions").delete().eq("id", insertData.id)
    }

    return NextResponse.json({
      success: true,
      message: "Supabase connection and operations successful",
      envCheck,
      tableRecords: selectData?.length || 0,
      testInsert: !!insertData,
    })
  } catch (error) {
    console.error("Supabase test error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Unexpected error during Supabase test",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
