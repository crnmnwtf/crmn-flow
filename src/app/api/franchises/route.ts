import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const franchises = await db.franchise.findMany({
      include: {
        user: true,
        inventory: true
      },
      orderBy: {
        createdAt: "desc"
      }
    })

    return NextResponse.json(franchises)
  } catch (error) {
    console.error("Error fetching franchises:", error)
    return NextResponse.json(
      { error: "Failed to fetch franchises" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      name,
      ownerName,
      email,
      phone,
      address,
      location,
      investment
    } = body

    const franchise = await db.franchise.create({
      data: {
        name,
        ownerName,
        email,
        phone,
        address,
        location: JSON.stringify(location),
        investment: parseFloat(investment),
        status: "APPLIED"
      },
      include: {
        user: true,
        inventory: true
      }
    })

    return NextResponse.json(franchise, { status: 201 })
  } catch (error) {
    console.error("Error creating franchise:", error)
    return NextResponse.json(
      { error: "Failed to create franchise" },
      { status: 500 }
    )
  }
}