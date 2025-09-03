import { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { jwtVerify, importJWK } from 'jose';

// Extend the Request interface to include user
declare global {
  namespace NodeJS {
    interface ProcessEnv {
      NEXTAUTH_SECRET: string;
    }
  }
}

interface UserJwtPayload {
  jti: string;
  iat: number;
  exp: number;
  userId: string;
  email: string;
  role: string;
}

// Authentication middleware
export async function withAuth(
  request: NextRequest,
  options?: {
    requiredRole?: string[];
    allowAnonymous?: boolean;
  }
) {
  const token = request.headers.get('authorization')?.split(' ')[1];
  
  if (!token) {
    if (options?.allowAnonymous) {
      return null;
    }
    
    throw new Error('Authentication required');
  }
  
  try {
    const secret = new TextEncoder().encode(process.env.NEXTAUTH_SECRET);
    const { payload } = await jwtVerify(token, secret) as { payload: UserJwtPayload };
    
    // Fetch user from database to verify they still exist and get latest data
    const user = await db.user.findUnique({
      where: { id: payload.userId }
    });
    
    if (!user) {
      throw new Error('User not found');
    }
    
    // Check role permissions if required
    if (options?.requiredRole && !options.requiredRole.includes(user.role)) {
      throw new Error('Insufficient permissions');
    }
    
    return user;
  } catch (error) {
    console.error('Authentication error:', error);
    throw new Error('Invalid or expired token');
  }
}

// Session helper
export async function getCurrentUser(request: NextRequest) {
  try {
    return await withAuth(request, { allowAnonymous: true });
  } catch (error) {
    return null;
  }
}

// Middleware that can be used in API routes
export async function authMiddleware(
  request: NextRequest,
  next: (user?: any) => Promise<Response> | Response,
  options?: {
    requiredRole?: string[];
    allowAnonymous?: boolean;
  }
) {
  try {
    const user = await withAuth(request, options);
    return await next(user);
  } catch (error: any) {
    return NextResponse.json(
      {
        error: 'Authentication Error',
        message: error.message || 'Invalid authentication',
        statusCode: 401
      },
      { status: 401 }
    );
  }
}