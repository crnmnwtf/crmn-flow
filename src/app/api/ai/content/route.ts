import { NextRequest, NextResponse } from "next/server"
import ZAI from 'z-ai-web-dev-sdk'

export async function POST(request: NextRequest) {
  try {
    const { type, topic, tone = "professional", platform = "general" } = await request.json()

    // Initialize ZAI SDK
    const zai = await ZAI.create()

    // Create content generation prompt based on type and platform
    const contentPrompts = {
      social_media: {
        general: "Create an engaging social media post about corn desserts. Include emojis, relevant hashtags, and a call to action.",
        instagram: "Create an Instagram post about corn desserts. Focus on visual appeal, use relevant hashtags, and include engagement questions.",
        facebook: "Create a Facebook post about corn desserts. Make it shareable and community-focused.",
        twitter: "Create a Twitter thread about corn desserts. Keep it concise, engaging, and tweet-worthy."
      },
      marketing: {
        general: "Write marketing copy for corn desserts. Highlight unique selling points and include a strong call to action.",
        email: "Create an email marketing campaign for corn desserts. Include subject line, body content, and call to action.",
        ad_copy: "Write compelling ad copy for corn desserts. Focus on benefits and create urgency."
      },
      blog: {
        general: "Write a blog post about corn desserts. Include an engaging title, introduction, body, and conclusion.",
        recipe: "Write a recipe blog post featuring corn desserts. Include ingredients, instructions, and tips.",
        story: "Write a storytelling blog post about the tradition and culture behind corn desserts."
      }
    }

    const selectedPrompt = contentPrompts[type as keyof typeof contentPrompts]?.[platform as keyof typeof contentPrompts[keyof typeof contentPrompts]] || 
                           contentPrompts.social_media.general

    const fullPrompt = `${selectedPrompt}

Topic: ${topic}
Tone: ${tone}

Please create engaging, original content that highlights the delicious and unique aspects of corn desserts. Make it appealing to food lovers and potential customers.`

    // Get AI completion
    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "You are a professional content creator specializing in food and beverage marketing. Create engaging, appetizing content that makes readers crave corn desserts."
        },
        {
          role: "user",
          content: fullPrompt
        }
      ],
      temperature: 0.8,
      max_tokens: 1000
    })

    const generatedContent = completion.choices[0]?.message?.content || "I'm sorry, I couldn't generate content at the moment."

    return NextResponse.json({
      content: generatedContent,
      type,
      topic,
      platform,
      timestamp: new Date()
    })

  } catch (error) {
    console.error("Error generating content:", error)
    return NextResponse.json(
      { error: "Failed to generate content" },
      { status: 500 }
    )
  }
}