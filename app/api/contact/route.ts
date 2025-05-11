import { NextResponse } from "next/server"

// Replace with your actual email address
const ADMIN_EMAIL = "admin@staticflow.com"

export async function POST(request: Request) {
  try {
    const formData = await request.formData()

    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const service = formData.get("service") as string
    const message = formData.get("message") as string

    // Validate form data
    if (!name || !email || !service) {
      return NextResponse.json({ success: false, message: "Please fill in all required fields" }, { status: 400 })
    }

    // In a real application, you would send an email here
    // For example, using a service like SendGrid, Mailgun, or AWS SES
    console.log("Contact form submission:", { name, email, service, message })

    // Example of how you would send an email using a hypothetical email service
    /*
    await sendEmail({
      to: ADMIN_EMAIL,
      subject: `New consultation request from ${name}`,
      body: `
        Name: ${name}
        Email: ${email}
        Service: ${service}
        Message: ${message}
      `
    })
    */

    // Return success
    return NextResponse.json({
      success: true,
      message: "Your consultation request has been submitted. We will contact you shortly.",
    })
  } catch (error) {
    console.error("Error submitting contact form:", error)
    return NextResponse.json(
      { success: false, message: "An error occurred while submitting your request. Please try again later." },
      { status: 500 },
    )
  }
}
