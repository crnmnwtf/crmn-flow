import { NextRequest, NextResponse } from "next/server"
import { getRealTimeAnalytics } from "@/lib/realtime/analytics"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const metric = searchParams.get('metric')
    const limit = parseInt(searchParams.get('limit') || '50')

    if (!metric) {
      return NextResponse.json(
        { error: "Metric parameter is required" },
        { status: 400 }
      )
    }

    const analytics = getRealTimeAnalytics()
    
    if (!analytics) {
      return NextResponse.json(
        { error: "Real-time analytics not initialized" },
        { status: 503 }
      )
    }

    const historicalData = analytics.getHistoricalData(metric, limit)

    return NextResponse.json({
      success: true,
      data: {
        metric,
        data: historicalData,
        count: historicalData.length
      },
      timestamp: new Date()
    })

  } catch (error) {
    console.error("Error fetching historical data:", error)
    return NextResponse.json(
      { 
        success: false, 
        error: "Failed to fetch historical data",
        details: error.message 
      },
      { status: 500 }
    )
  }
}