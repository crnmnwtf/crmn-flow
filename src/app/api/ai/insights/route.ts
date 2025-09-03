import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"
import ZAI from 'z-ai-web-dev-sdk'

export async function POST(request: NextRequest) {
  try {
    const { type } = await request.json()

    // Fetch relevant data based on insight type
    let data = {}
    let context = ""

    switch (type) {
      case "sales":
        // Get sales data from financial records
        const salesData = await db.financialRecord.findMany({
          where: { type: "INCOME" },
          orderBy: { date: "desc" },
          take: 30
        })
        data = { salesData }
        context = "Analyze the following sales data and provide insights:"
        break

      case "financial":
        // Get financial summary
        const financialRecords = await db.financialRecord.findMany({
          orderBy: { date: "desc" },
          take: 50
        })
        const totalIncome = financialRecords
          .filter(record => record.type === "INCOME")
          .reduce((sum, record) => sum + record.amount, 0)
        const totalExpenses = financialRecords
          .filter(record => record.type === "EXPENSE")
          .reduce((sum, record) => sum + record.amount, 0)
        data = { totalIncome, totalExpenses, financialRecords }
        context = "Analyze this financial data and provide business insights:"
        break

      case "marketing":
        // Get campaign data
        const campaigns = await db.campaign.findMany({
          include: { metrics: true },
          orderBy: { createdAt: "desc" },
          take: 20
        })
        data = { campaigns }
        context = "Analyze these marketing campaigns and provide insights:"
        break

      case "operations":
        // Get operational data
        const [mobileUnits, franchises, participants] = await Promise.all([
          db.mobileUnit.findMany({ take: 20 }),
          db.franchise.findMany({ take: 20 }),
          db.programParticipant.findMany({ take: 20 })
        ])
        data = { mobileUnits, franchises, participants }
        context = "Analyze these operational metrics and provide insights:"
        break

      default:
        return NextResponse.json(
          { error: "Invalid insight type" },
          { status: 400 }
        )
    }

    // Initialize ZAI SDK
    const zai = await ZAI.create()

    // Create prompt for AI analysis
    const analysisPrompt = `${context}

Data: ${JSON.stringify(data, null, 2)}

Please provide:
1. Key insights and trends
2. Areas of concern or opportunity
3. Specific actionable recommendations
4. Predictions for the next quarter

Format your response in clear, actionable points suitable for a business owner.`

    // Get AI analysis
    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "You are a business intelligence expert specializing in food and beverage businesses. Provide data-driven insights and actionable recommendations."
        },
        {
          role: "user",
          content: analysisPrompt
        }
      ],
      temperature: 0.7,
      max_tokens: 1500
    })

    const aiResponse = completion.choices[0]?.message?.content || "I'm sorry, I couldn't generate insights at the moment."

    return NextResponse.json({
      insights: aiResponse,
      data: data,
      timestamp: new Date()
    })

  } catch (error) {
    console.error("Error generating insights:", error)
    return NextResponse.json(
      { error: "Failed to generate insights" },
      { status: 500 }
    )
  }
}