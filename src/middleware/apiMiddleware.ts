import { NextRequest, NextFetchEvent } from 'next/server';
import { NextResponse } from 'next/server';

// Define error types
interface APIError extends Error {
  statusCode?: number;
  errors?: Record<string, string[]>;
}

// Custom error classes
export class BadRequestError extends Error implements APIError {
  statusCode = 400;
  constructor(message: string) {
    super(message);
    this.name = 'BadRequestError';
  }
}

export class UnauthorizedError extends Error implements APIError {
  statusCode = 401;
  constructor(message: string) {
    super(message);
    this.name = 'UnauthorizedError';
  }
}

export class ForbiddenError extends Error implements APIError {
  statusCode = 403;
  constructor(message: string) {
    super(message);
    this.name = 'ForbiddenError';
  }
}

export class NotFoundError extends Error implements APIError {
  statusCode = 404;
  constructor(message: string) {
    super(message);
    this.name = 'NotFoundError';
  }
}

export class InternalServerError extends Error implements APIError {
  statusCode = 500;
  constructor(message: string) {
    super(message);
    this.name = 'InternalServerError';
  }
}

// Error handler middleware
export async function errorHandler(
  request: NextRequest,
  event: NextFetchEvent,
  next: () => Promise<Response>
): Promise<Response> {
  try {
    return await next();
  } catch (error: any) {
    console.error('API Error:', error);
    
    // Handle known error types
    if (error instanceof BadRequestError) {
      return NextResponse.json(
        { 
          error: 'Bad Request',
          message: error.message,
          statusCode: 400
        },
        { status: 400 }
      );
    }
    
    if (error instanceof UnauthorizedError) {
      return NextResponse.json(
        { 
          error: 'Unauthorized',
          message: error.message,
          statusCode: 401
        },
        { status: 401 }
      );
    }
    
    if (error instanceof ForbiddenError) {
      return NextResponse.json(
        { 
          error: 'Forbidden',
          message: error.message,
          statusCode: 403
        },
        { status: 403 }
      );
    }
    
    if (error instanceof NotFoundError) {
      return NextResponse.json(
        { 
          error: 'Not Found',
          message: error.message,
          statusCode: 404
        },
        { status: 404 }
      );
    }
    
    // Handle Prisma errors
    if (error.code && error.code.startsWith('P')) {
      return NextResponse.json(
        { 
          error: 'Database Error',
          message: 'A database error occurred',
          statusCode: 500
        },
        { status: 500 }
      );
    }
    
    // Handle validation errors (Zod)
    if (error.issues) {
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
    
    // Default error response
    return NextResponse.json(
      { 
        error: 'Internal Server Error',
        message: process.env.NODE_ENV === 'development' ? error.message : 'An unexpected error occurred',
        statusCode: 500
      },
      { status: 500 }
    );
  }
}

// Rate limiting middleware
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

export async function rateLimiter(
  request: NextRequest,
  event: NextFetchEvent,
  next: () => Promise<Response>
): Promise<Response> {
  const ip = request.ip || request.headers.get('x-forwarded-for') || 'unknown';
  const key = `${ip}:${request.nextUrl.pathname}`;
  const limit = 100; // requests
  const windowMs = 15 * 60 * 1000; // 15 minutes
  
  const now = Date.now();
  const window = rateLimitMap.get(key);
  
  if (!window || window.resetTime < now) {
    rateLimitMap.set(key, {
      count: 1,
      resetTime: now + windowMs
    });
  } else {
    if (window.count >= limit) {
      return NextResponse.json(
        { 
          error: 'Too Many Requests',
          message: 'Rate limit exceeded. Please try again later.',
          statusCode: 429
        },
        { status: 429 }
      );
    }
    
    rateLimitMap.set(key, {
      count: window.count + 1,
      resetTime: window.resetTime
    });
  }
  
  return next();
}