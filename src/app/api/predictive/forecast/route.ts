import { NextRequest, NextResponse } from "next/server"
import { predictiveEngine } from "@/lib/predictive/engine"

export async function POST(request: NextRequest) {
  try {
    const { historicalData, type } = await request.json()

    if (!historicalData || !type) {
      return NextResponse.json(
        { error: "Historical data and type are required" },
        { status: 400 }
      )
    }

    let result

    switch (type) {
      case "demand":
        result = await predictiveEngine.demandForecasting(historicalData)
        break
      case "churn":
        result = await predictiveEngine.customerChurnPrediction(historicalData)
        break
      case "pricing":
        result = await predictiveEngine.priceOptimization(historicalData)
        break
      case "inventory":
        result = await predictiveEngine.inventoryPrediction(historicalData)
        break
      default:
        return NextResponse.json(
          { error: "Invalid prediction type" },
          { status: 400 }
        )
    }

    return NextResponse.json({
      success: true,
      data: result,
      type,
      timestamp: new Date()
    })

  } catch (error) {
    console.error("Error in predictive API:", error)
    return NextResponse.json(
      { 
        success: false, 
        error: "Failed to generate prediction",
        details: error.message 
      },
      { status: 500 }
    )
  }
}