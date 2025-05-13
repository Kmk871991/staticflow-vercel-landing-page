"use server"

import { createServerSupabaseClient } from "@/lib/supabase"
import { redirect } from "next/navigation"

export async function submitContactFormToSupabase(formData: FormData) {
  try {
    // Extract form data
    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const service = formData.get("service") as string
    const message = formData.get("message") as string

    // Validate form data
    if (!name || !email || !service) {
      return {
        success: false,
        message: "Please fill in all required fields",
      }
    }

    // Initialize Supabase client
    const supabase = createServerSupabaseClient()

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

    // In a real application, you would also send an email here
    console.log("Contact form submission stored in Supabase:", { name, email, service, message })

    // Redirect to thank you page
    redirect("/thank-you")
  } catch (error) {
    console.error("Error submitting contact form:", error)
    return {
      success: false,
      message: "An error occurred while submitting your request. Please try again later.",
    }
  }
}
