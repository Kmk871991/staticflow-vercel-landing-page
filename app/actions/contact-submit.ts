"use server"

import { createClient } from "@supabase/supabase-js"
import { redirect } from "next/navigation"

export async function submitContactForm(formData: FormData) {
  // Extract form data
  const name = formData.get("name") as string
  const email = formData.get("email") as string
  const service = formData.get("service") as string
  const message = (formData.get("message") as string) || ""

  // Validate required fields
  if (!name || !email || !service) {
    return {
      success: false,
      message: "Please fill in all required fields",
    }
  }

  try {
    // Initialize Supabase client
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

    const supabase = createClient(supabaseUrl, supabaseServiceKey)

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
      console.error("Error inserting data into Supabase:", error)
      return {
        success: false,
        message: "An error occurred while submitting your request. Please try again later.",
      }
    }

    // If successful, redirect to thank you page
    redirect("/thank-you")
  } catch (error) {
    console.error("Error submitting contact form:", error)
    return {
      success: false,
      message: "An error occurred while submitting your request. Please try again later.",
    }
  }
}
