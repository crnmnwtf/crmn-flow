import { NextRequest, NextResponse } from "next/server"
import { personalizationEngine } from "@/lib/personalization/engine"

export async function POST(request: NextRequest) {
  try {
    const { customerData } = await request.json()

    if (!customerData) {
      return NextResponse.json(
        { error: "Customer data is required" },
        { status: 400 }
      )
    }

    const profile = await personalizationEngine.createCustomerProfile(customerData)

    return NextResponse.json({
      success: true,
      data: profile,
      timestamp: new Date()
    })

  } catch (error) {
    console.error("Error creating customer profile:", error)
    return NextResponse.json(
      { 
        success: false, 
        error: "Failed to create customer profile",
        details: error.message 
      },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { customerId, interactionData } = await request.json()

    if (!customerId || !interactionData) {
      return NextResponse.json(
        { error: "Customer ID and interaction data are required" },
        { status: 400 }
      )
    }

    const profile = await personalizationEngine.updateCustomerProfile(customerId, interactionData)

    if (!profile) {
      return NextResponse.json(
        { error: "Customer not found" },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: profile,
      timestamp: new Date()
    })

  } catch (error) {
    console.error("Error updating customer profile:", error)
    return NextResponse.json(
      { 
        success: false, 
        error: "Failed to update customer profile",
        details: error.message 
      },
      { status: 500 }
    )
  }
}