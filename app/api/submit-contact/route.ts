import { createClient } from "@supabase/supabase-js"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  console.log("Contact form API called")

  try {
    const formData = await request.formData()

    // Extract form data
    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const service = formData.get("service") as string
    const message = (formData.get("message") as string) || ""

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
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

    if (!supabaseUrl || !supabaseAnonKey) {
      console.error("Missing Supabase environment variables")
      return NextResponse.json(
        {
          success: false,
          message: "Server configuration error",
        },
        { status: 500 },
      )
    }

    console.log("Initializing Supabase client...")
    const supabase = createClient(supabaseUrl, supabaseAnonKey)

    // Insert data into Supabase
    console.log("Inserting data into Supabase...")
    const { data, error } = await supabase
      .from("contact_submissions")
      .insert([
        {
          name,
          email,
          service,
          message,
          status: "new",
          created_at: new Date().toISOString(),
        },
      ])
      .select()

    if (error) {
      console.error("Supabase error:", error)
      return NextResponse.json(
        {
          success: false,
          message: "Failed to submit form. Please try again.",
        },
        { status: 500 },
      )
    }

    console.log("Data inserted successfully:", data)

    // Return success
    return NextResponse.json({
      success: true,
      message: "Form submitted successfully",
    })
  } catch (error) {
    console.error("Error in contact form submission:", error)
    return NextResponse.json(
      {
        success: false,
        message: "An unexpected error occurred",
      },
      { status: 500 },
    )
  }
}
