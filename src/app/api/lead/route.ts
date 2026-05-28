import { NextResponse } from "next/server";
import { z } from "zod";

// Server-side lead input validation schema
const leadSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters."),
  companyName: z.string().optional(),
  email: z.string().email("Please specify a valid email address."),
  phone: z.string().min(8, "Please specify a valid phone number."),
  service: z.string().min(2, "Please select an interest service category."),
  budget: z.string().min(2, "Please select a budget range."),
  details: z.string().min(5, "Project details must be at least 5 characters."),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Server-side Zod validation check
    const validationResult = leadSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { 
          status: "error", 
          message: "Validation failed.", 
          errors: validationResult.error.flatten().fieldErrors 
        },
        { status: 400 }
      );
    }

    const leadData = validationResult.data;
    
    // Resolve Script URL from environment config
    const scriptUrl = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL || process.env.GOOGLE_SCRIPT_URL;
    
    if (!scriptUrl) {
      console.warn("Missing GOOGLE_SCRIPT_URL inside environment setups. Lead recorded only in console logs.");
      console.log("Mock lead capture payload:", leadData);
      
      // Fallback response for dev sandbox where env might not be fully configured yet
      return NextResponse.json({
        status: "success",
        message: "Lead captured successfully (Sandbox Mode, no active Apps Script URL)",
        lead: leadData
      });
    }

    // Forward the payload to Google Sheets Web App URL
    const response = await fetch(scriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(leadData),
    });

    if (!response.ok) {
      throw new Error(`Google Apps Script API responded with status: ${response.status}`);
    }

    const responseData = await response.json();

    return NextResponse.json({
      status: "success",
      message: "Lead recorded in Google Sheets successfully.",
      data: responseData
    });

  } catch (error) {
    console.error("Server API lead forward error:", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      { 
        status: "error", 
        message: "An internal server error occurred while routing the lead.", 
        details: errorMessage 
      },
      { status: 500 }
    );
  }
}
