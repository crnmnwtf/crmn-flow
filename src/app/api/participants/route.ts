import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const participants = await db.programParticipant.findMany({
      include: {
        user: true
      },
      orderBy: {
        createdAt: "desc"
      }
    })

    return NextResponse.json(participants)
  } catch (error) {
    console.error("Error fetching participants:", error)
    return NextResponse.json(
      { error: "Failed to fetch participants" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      name,
      email,
      phone,
      address,
      programType,
      notes
    } = body

    const participant = await db.programParticipant.create({
      data: {
        name,
        email,
        phone,
        address,
        programType,
        notes,
        status: "APPLIED"
      },
      include: {
        user: true
      }
    })

    return NextResponse.json(participant, { status: 201 })
  } catch (error) {
    console.error("Error creating participant:", error)
    return NextResponse.json(
      { error: "Failed to create participant" },
      { status: 500 }
    )
  }
}