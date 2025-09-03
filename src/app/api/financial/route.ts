import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const financialRecords = await db.financialRecord.findMany({
      include: {
        user: true
      },
      orderBy: {
        date: "desc"
      }
    })

    return NextResponse.json(financialRecords)
  } catch (error) {
    console.error("Error fetching financial records:", error)
    return NextResponse.json(
      { error: "Failed to fetch financial records" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      type,
      amount,
      description,
      category,
      date
    } = body

    const financialRecord = await db.financialRecord.create({
      data: {
        type,
        amount: parseFloat(amount),
        description,
        category,
        date: new Date(date)
      },
      include: {
        user: true
      }
    })

    return NextResponse.json(financialRecord, { status: 201 })
  } catch (error) {
    console.error("Error creating financial record:", error)
    return NextResponse.json(
      { error: "Failed to create financial record" },
      { status: 500 }
    )
  }
}