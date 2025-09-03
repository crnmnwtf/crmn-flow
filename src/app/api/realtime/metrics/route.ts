import { NextRequest, NextResponse } from "next/server"
import { getRealTimeAnalytics } from "@/lib/realtime/analytics"

export async function GET(request: NextRequest) {
  try {
    const analytics = getRealTimeAnalytics()
    
    if (!analytics) {
      return NextResponse.json(
        { error: "Real-time analytics not initialized" },
        { status: 503 }
      )
    }

    const latestMetrics = analytics.getLatestMetrics()

    return NextResponse.json({
      success: true,
      data: latestMetrics,
      timestamp: new Date()
    })

  } catch (error) {
    console.error("Error fetching real-time metrics:", error)
    return NextResponse.json(
      { 
        success: false, 
        error: "Failed to fetch real-time metrics",
        details: error.message 
      },
      { status: 500 }
    )
  }
}