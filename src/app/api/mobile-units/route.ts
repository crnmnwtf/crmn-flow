import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const mobileUnits = await db.mobileUnit.findMany({
      include: {
        operator: true,
        routes: true,
        inventory: true
      },
      orderBy: {
        createdAt: "desc"
      }
    })

    return NextResponse.json(mobileUnits)
  } catch (error) {
    console.error("Error fetching mobile units:", error)
    return NextResponse.json(
      { error: "Failed to fetch mobile units" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      name,
      location,
      capacity,
      operatorId
    } = body

    const mobileUnit = await db.mobileUnit.create({
      data: {
        name,
        location: JSON.stringify(location),
        capacity: parseInt(capacity),
        currentLoad: 0,
        operatorId,
        status: "ACTIVE"
      },
      include: {
        operator: true,
        routes: true,
        inventory: true
      }
    })

    return NextResponse.json(mobileUnit, { status: 201 })
  } catch (error) {
    console.error("Error creating mobile unit:", error)
    return NextResponse.json(
      { error: "Failed to create mobile unit" },
      { status: 500 }
    )
  }
}