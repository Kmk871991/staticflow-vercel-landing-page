import { createServerSupabaseClient } from "@/lib/supabase"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const supabase = createServerSupabaseClient()

    // Test the connection by getting the count of submissions
    const { count, error } = await supabase.from("contact_submissions").select("*", { count: "exact", head: true })

    if (error) {
      throw error
    }

    return NextResponse.json({
      success: true,
      message: "Supabase connection successful",
      count,
    })
  } catch (error) {
    console.error("Supabase connection test failed:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Supabase connection failed",
        error: JSON.stringify(error),
      },
      { status: 500 },
    )
  }
}
