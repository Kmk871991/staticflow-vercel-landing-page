import { NextResponse } from "next/server"

// In-memory storage for demo purposes
// In production, you'd use a proper database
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
  console.log("Simple contact form API called")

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
      name,
      email,
      service,
      message: message || "",
      created_at: new Date().toISOString(),
      status: "new",
    }

    // Add to in-memory storage
    submissions.push(newSubmission)

    console.log("Contact form submission saved:", newSubmission)
    console.log("Total submissions:", submissions.length)

    // Simulate a brief processing delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Return success
    return NextResponse.json({
      success: true,
      message: "Your consultation request has been submitted successfully. We will contact you shortly.",
    })
  } catch (error) {
    console.error("Error in contact form submission:", error)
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
    console.log("Admin requesting submissions, total:", submissions.length)

    // Return submissions sorted by newest first
    const sortedSubmissions = [...submissions].sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    )

    return NextResponse.json({
      success: true,
      data: sortedSubmissions,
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
