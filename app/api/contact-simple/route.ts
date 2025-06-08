import { NextResponse } from "next/server"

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

    // For now, just log the submission and return success
    // In a real application, you would send an email or save to a database
    console.log("Contact form submission:", {
      name,
      email,
      service,
      message,
      timestamp: new Date().toISOString(),
    })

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
