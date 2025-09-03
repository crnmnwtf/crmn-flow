import { z } from 'zod';
import { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

// Validation middleware
export function withValidation<T extends z.ZodTypeAny>(
  schema: T,
  handler: (data: z.infer<T>, request: NextRequest) => Promise<Response> | Response
) {
  return async (request: NextRequest) => {
    try {
      // Parse request body for POST/PUT/PATCH requests
      let data: any;
      
      if (['POST', 'PUT', 'PATCH'].includes(request.method)) {
        const body = await request.json();
        data = schema.parse(body);
      } else if (request.method === 'GET') {
        // For GET requests, validate query parameters
        const searchParams = new URLSearchParams(request.nextUrl.searchParams);
        const params: Record<string, string> = {};
        
        for (const [key, value] of searchParams.entries()) {
          params[key] = value;
        }
        
        data = schema.parse(params);
      } else {
        data = {};
      }
      
      return await handler(data, request);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return NextResponse.json(
          {
            error: 'Validation Error',
            message: 'Invalid input data',
            details: error.issues,
            statusCode: 400
          },
          { status: 400 }
        );
      }
      
      return NextResponse.json(
        {
          error: 'Internal Server Error',
          message: 'An unexpected error occurred',
          statusCode: 500
        },
        { status: 500 }
      );
    }
  };
}

// Common validation schemas
export const idSchema = z.object({
  id: z.string().min(1, 'ID is required')
});

export const paginationSchema = z.object({
  page: z.string().optional().default('1'),
  limit: z.string().optional().default('10')
}).refine(data => {
  const page = parseInt(data.page);
  const limit = parseInt(data.limit);
  return page > 0 && limit > 0 && limit <= 100;
}, {
  message: 'Page must be greater than 0 and limit must be between 1 and 100'
});

export const dateRangeSchema = z.object({
  startDate: z.string().optional(),
  endDate: z.string().optional()
}).refine(data => {
  if (data.startDate && data.endDate) {
    return new Date(data.startDate) <= new Date(data.endDate);
  }
  return true;
}, {
  message: 'Start date must be before end date'
});

export const searchSchema = z.object({
  query: z.string().optional(),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).optional().default('asc')
});