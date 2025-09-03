import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"
import { logger } from "@/lib/logging/logger"
import { z } from "zod"
import { withValidation } from "@/middleware/validationMiddleware"
import { authMiddleware } from "@/middleware/authMiddleware"
import { CampaignStatus } from "@prisma/client"

// Validation schemas
const campaignSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().optional(),
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
  budget: z.number().positive(),
  targetAudience: z.string().optional(),
  channels: z.array(z.string()).optional()
})

const campaignQuerySchema = z.object({
  status: z.enum(["PLANNING", "ACTIVE", "COMPLETED", "CANCELLED"]).optional(),
  page: z.string().optional().default("1"),
  limit: z.string().optional().default("10")
})

// GET handler with validation and authentication
export async function GET(request: NextRequest) {
  return authMiddleware(request, async (user) => {
    logger.apiRequest("GET", "/api/campaigns", user?.id)
    
    const startTime = Date.now()
    
    try {
      // Parse and validate query parameters
      const searchParams = new URLSearchParams(request.nextUrl.searchParams)
      const params: Record<string, string> = {}
      
      for (const [key, value] of searchParams.entries()) {
        params[key] = value
      }
      
      const { status, page, limit } = campaignQuerySchema.parse(params)
      
      // Convert to numbers
      const pageNum = parseInt(page)
      const limitNum = parseInt(limit)
      
      // Build where clause
      const where: any = {}
      if (status) {
        where.status = status
      }
      
      // Fetch campaigns with pagination
      const [campaigns, total] = await Promise.all([
        db.campaign.findMany({
          where,
          include: {
            metrics: true
          },
          orderBy: {
            createdAt: "desc"
          },
          skip: (pageNum - 1) * limitNum,
          take: limitNum
        }),
        db.campaign.count({ where })
      ])
      
      const duration = Date.now() - startTime
      logger.apiResponse("GET", "/api/campaigns", 200, duration)
      
      return NextResponse.json({
        data: campaigns,
        pagination: {
          page: pageNum,
          limit: limitNum,
          total,
          pages: Math.ceil(total / limitNum)
        }
      })
    } catch (error: any) {
      const duration = Date.now() - startTime
      logger.error("Error fetching campaigns", { 
        error: error.message,
        stack: error.stack,
        duration
      }, error)
      
      return NextResponse.json(
        { 
          error: "Failed to fetch campaigns",
          message: process.env.NODE_ENV === 'development' ? error.message : undefined
        },
        { status: 500 }
      )
    }
  })
}

// POST handler with validation and authentication
export async function POST(request: NextRequest) {
  return authMiddleware(request, async (user) => {
    logger.apiRequest("POST", "/api/campaigns", user?.id)
    
    const startTime = Date.now()
    
    // Use validation middleware
    return withValidation(campaignSchema, async (data) => {
      try {
        const {
          name,
          description,
          startDate,
          endDate,
          budget,
          targetAudience,
          channels
        } = data

        const campaign = await db.campaign.create({
          data: {
            name,
            description,
            startDate: new Date(startDate),
            endDate: new Date(endDate),
            budget,
            targetAudience,
            channels: JSON.stringify(channels || []),
            status: CampaignStatus.PLANNING
          },
          include: {
            metrics: true
          }
        })

        const duration = Date.now() - startTime
        logger.apiResponse("POST", "/api/campaigns", 201, duration)
        
        // Emit real-time event
        // Note: In a real implementation, you would emit this through your Socket.IO instance
        
        return NextResponse.json(campaign, { status: 201 })
      } catch (error: any) {
        const duration = Date.now() - startTime
        logger.error("Error creating campaign", { 
          error: error.message,
          stack: error.stack,
          duration
        }, error)
        
        return NextResponse.json(
          { 
            error: "Failed to create campaign",
            message: process.env.NODE_ENV === 'development' ? error.message : undefined
          },
          { status: 500 }
        )
      }
    })(request)
  }, { requiredRole: ["ADMIN", "MANAGER"] }) // Only admins and managers can create campaigns
}