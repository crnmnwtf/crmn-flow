import { NextRequest, NextResponse } from "next/server"
import ZAI from 'z-ai-web-dev-sdk'

export async function POST(request: NextRequest) {
  try {
    const { messages, tool } = await request.json()

    // Initialize ZAI SDK
    const zai = await ZAI.create()

    // Create system prompt based on the selected tool
    const systemPrompts = {
      chat: "You are a helpful business assistant for CRNMN, a corn dessert company. Provide helpful, concise, and actionable advice about business management, marketing, operations, and growth strategies.",
      marketing: "You are a marketing expert specializing in food and beverage businesses, particularly corn desserts. Provide creative marketing strategies, campaign ideas, and promotional tactics that are practical and effective for a local business.",
      financial: "You are a financial analyst with expertise in small business finance. Provide clear, actionable financial advice, analysis, and forecasts. Focus on practical steps to improve profitability and manage cash flow.",
      insights: "You are a business intelligence expert. Analyze business data and provide actionable insights, identify trends, and recommend strategies for growth and optimization.",
      content: "You are a content creation specialist for food businesses. Create engaging marketing content, social media posts, and promotional copy that highlights the unique aspects of corn desserts.",
      image: "You are an AI that helps generate image descriptions for marketing purposes. Create detailed, vivid descriptions that would be perfect for generating images of corn desserts and related marketing materials."
    }

    const systemPrompt = systemPrompts[tool as keyof typeof systemPrompts] || systemPrompts.chat

    // Format messages for the AI
    const formattedMessages = [
      {
        role: "system",
        content: systemPrompt
      },
      ...messages.map((msg: any) => ({
        role: msg.role,
        content: msg.content
      }))
    ]

    // Get AI completion
    const completion = await zai.chat.completions.create({
      messages: formattedMessages,
      temperature: 0.7,
      max_tokens: 1000
    })

    const aiResponse = completion.choices[0]?.message?.content || "I'm sorry, I couldn't generate a response at the moment."

    return NextResponse.json({
      response: aiResponse,
      timestamp: new Date()
    })

  } catch (error) {
    console.error("Error in AI chat:", error)
    return NextResponse.json(
      { error: "Failed to get AI response" },
      { status: 500 }
    )
  }
}