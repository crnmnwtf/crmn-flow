import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const events = await db.communityEvent.findMany({
      include: {
        user: true
      },
      orderBy: {
        eventDate: "asc"
      }
    })

    return NextResponse.json(events)
  } catch (error) {
    console.error("Error fetching events:", error)
    return NextResponse.json(
      { error: "Failed to fetch events" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      title,
      description,
      location,
      eventDate
    } = body

    const event = await db.communityEvent.create({
      data: {
        title,
        description,
        location,
        eventDate: new Date(eventDate),
        status: "PLANNING"
      },
      include: {
        user: true
      }
    })

    return NextResponse.json(event, { status: 201 })
  } catch (error) {
    console.error("Error creating event:", error)
    return NextResponse.json(
      { error: "Failed to create event" },
      { status: 500 }
    )
  }
}