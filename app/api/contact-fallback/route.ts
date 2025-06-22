import { NextResponse } from "next/server"

// Simple in-memory storage as fallback
const submissions: Array<{
  id: string
  name: string
  email: string
  service: string
  message: string
  created_at: string
  status: string
}> = []

export async function POST(request: Request) {
  console.log("Fallback contact form API called")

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

    // Create a new submission
    const newSubmission = {
      id: Date.now().toString(),
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      service: String(service).trim(),
      message: message ? String(message).trim() : "",
      created_at: new Date().toISOString(),
      status: "new",
    }

    // Add to in-memory storage
    submissions.push(newSubmission)

    console.log("Contact form submission saved to fallback storage:", newSubmission)
    console.log("Total submissions in fallback:", submissions.length)

    // Simulate a brief processing delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Return success
    return NextResponse.json({
      success: true,
      message: "Your consultation request has been submitted successfully. We will contact you shortly.",
    })
  } catch (error) {
    console.error("Error in fallback contact form submission:", error)
    return NextResponse.json(
      {
        success: false,
        message: "An unexpected error occurred. Please try again.",
      },
      { status: 500 },
    )
  }
}

// GET endpoint to retrieve submissions
export async function GET() {
  try {
    console.log("Admin requesting submissions from fallback, total:", submissions.length)

    const sortedSubmissions = [...submissions].sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    )

    return NextResponse.json({
      success: true,
      data: sortedSubmissions,
    })
  } catch (error) {
    console.error("Error fetching fallback submissions:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch submissions",
      },
      { status: 500 },
    )
  }
}
