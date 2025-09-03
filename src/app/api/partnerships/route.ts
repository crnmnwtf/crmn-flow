import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const partnerships = await db.partnership.findMany({
      include: {
        user: true
      },
      orderBy: {
        createdAt: "desc"
      }
    })

    return NextResponse.json(partnerships)
  } catch (error) {
    console.error("Error fetching partnerships:", error)
    return NextResponse.json(
      { error: "Failed to fetch partnerships" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      name,
      type,
      description,
      contactName,
      contactEmail,
      contactPhone,
      terms
    } = body

    const partnership = await db.partnership.create({
      data: {
        name,
        type,
        description,
        contactName,
        contactEmail,
        contactPhone,
        terms: JSON.stringify(terms || {}),
        status: "PROSPECT"
      },
      include: {
        user: true
      }
    })

    return NextResponse.json(partnership, { status: 201 })
  } catch (error) {
    console.error("Error creating partnership:", error)
    return NextResponse.json(
      { error: "Failed to create partnership" },
      { status: 500 }
    )
  }
}