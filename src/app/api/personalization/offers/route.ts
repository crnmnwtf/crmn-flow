import { NextRequest, NextResponse } from "next/server"
import { personalizationEngine } from "@/lib/personalization/engine"

export async function POST(request: NextRequest) {
  try {
    const { customerId } = await request.json()

    if (!customerId) {
      return NextResponse.json(
        { error: "Customer ID is required" },
        { status: 400 }
      )
    }

    const offers = await personalizationEngine.generatePersonalizedOffers(customerId)

    return NextResponse.json({
      success: true,
      data: offers,
      customerId,
      timestamp: new Date()
    })

  } catch (error) {
    console.error("Error generating personalized offers:", error)
    return NextResponse.json(
      { 
        success: false, 
        error: "Failed to generate personalized offers",
        details: error.message 
      },
      { status: 500 }
    )
  }
}