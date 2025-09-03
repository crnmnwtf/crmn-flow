import { NextRequest, NextResponse } from "next/server"
import { predictiveEngine } from "@/lib/predictive/engine"

export async function GET(request: NextRequest) {
  try {
    const insights = await predictiveEngine.generateBusinessInsights()

    if (!insights) {
      return NextResponse.json(
        { error: "Failed to generate insights" },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      data: insights,
      timestamp: new Date()
    })

  } catch (error) {
    console.error("Error generating insights:", error)
    return NextResponse.json(
      { 
        success: false, 
        error: "Failed to generate insights",
        details: error.message 
      },
      { status: 500 }
    )
  }
}