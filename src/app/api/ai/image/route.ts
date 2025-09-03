import { NextRequest, NextResponse } from "next/server"
import ZAI from 'z-ai-web-dev-sdk'

export async function POST(request: NextRequest) {
  try {
    const { prompt, size = "1024x1024" } = await request.json()

    // Initialize ZAI SDK
    const zai = await ZAI.create()

    // Enhanced prompt for better corn dessert images
    const enhancedPrompt = `Professional food photography of ${prompt}, corn dessert, delicious, appetizing, high quality, commercial food photography, studio lighting, vibrant colors, --ar 16:9 --style raw`

    // Generate image
    const response = await zai.images.generations.create({
      prompt: enhancedPrompt,
      size: size as any
    })

    const imageData = response.data[0]

    if (!imageData || !imageData.base64) {
      throw new Error("Failed to generate image")
    }

    return NextResponse.json({
      image: imageData.base64,
      prompt: enhancedPrompt,
      timestamp: new Date()
    })

  } catch (error) {
    console.error("Error generating image:", error)
    return NextResponse.json(
      { error: "Failed to generate image" },
      { status: 500 }
    )
  }
}