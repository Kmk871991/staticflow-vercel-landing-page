import { createClient } from "@supabase/supabase-js"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const formData = await request.formData()

    // Extract form data
    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const service = formData.get("service") as string
    const message = (formData.get("message") as string) || ""

    // Validate form data
    if (!name || !email || !service) {
      return NextResponse.json({ success: false, message: "Please fill in all required fields" }, { status: 400 })
    }

    // Initialize Supabase client with anonymous key
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

    const supabase = createClient(supabaseUrl, supabaseAnonKey)

    // Insert data into Supabase
    const { error } = await supabase.from("contact_submissions").insert([
      {
        name,
        email,
        service,
        message,
        status: "new",
      },
    ])

    if (error) {
      console.error("Error inserting data:", error)
      return NextResponse.json({ success: false, message: "Failed to submit form. Please try again." }, { status: 500 })
    }

    // Return success
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error in contact form submission:", error)
    return NextResponse.json({ success: false, message: "An unexpected error occurred" }, { status: 500 })
  }
}
