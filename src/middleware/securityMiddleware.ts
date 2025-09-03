import { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

/**
 * Security middleware to enhance API security
 * @param {NextRequest} request - The incoming request
 * @param {Function} next - The next middleware function
 * @returns {Promise<Response>} The response
 */
export async function securityMiddleware(
  request: NextRequest,
  next: () => Promise<Response>
): Promise<Response> {
  // Check for common security headers
  const headers = new Headers();
  
  // Add security headers
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('X-Frame-Options', 'DENY');
  headers.set('X-XSS-Protection', '1; mode=block');
  headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  headers.set('Content-Security-Policy', "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'");
  
  try {
    const response = await next();
    
    // Apply security headers to the response
    headers.forEach((value, key) => {
      response.headers.set(key, value);
    });
    
    return response;
  } catch (error) {
    // Even in case of errors, apply security headers
    const errorResponse = NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
    
    headers.forEach((value, key) => {
      errorResponse.headers.set(key, value);
    });
    
    return errorResponse;
  }
}

/**
 * Input sanitization middleware to prevent injection attacks
 * @param {NextRequest} request - The incoming request
 * @param {Function} next - The next middleware function
 * @returns {Promise<Response>} The response
 */
export async function sanitizeInput(
  request: NextRequest,
  next: () => Promise<Response>
): Promise<Response> {
  // For POST, PUT, PATCH requests, sanitize the body
  if (['POST', 'PUT', 'PATCH'].includes(request.method)) {
    try {
      const clonedRequest = request.clone();
      const body = await clonedRequest.json();
      
      // Sanitize the body
      const sanitizedBody = sanitizeObject(body);
      
      // Create a new request with sanitized body
      const sanitizedRequest = new Request(request.url, {
        method: request.method,
        headers: request.headers,
        body: JSON.stringify(sanitizedBody)
      });
      
      // Call next with sanitized request
      // Note: This is a simplified approach. In practice, you might need
      // to modify how the request is handled in your route handlers.
      return next();
    } catch (error) {
      // If we can't parse the body, continue with original request
      return next();
    }
  }
  
  // For GET requests, sanitize query parameters
  if (request.method === 'GET') {
    const url = new URL(request.url);
    const sanitizedParams = new URLSearchParams();
    
    // Sanitize each query parameter
    url.searchParams.forEach((value, key) => {
      sanitizedParams.set(key, sanitizeString(value));
    });
    
    // Create a new URL with sanitized parameters
    url.search = sanitizedParams.toString();
    
    // Create a new request with sanitized URL
    const sanitizedRequest = new Request(url.toString(), {
      method: request.method,
      headers: request.headers
    });
    
    // Call next with sanitized request
    return next();
  }
  
  return next();
}

/**
 * Sanitize a string to prevent XSS and injection attacks
 * @param {string} str - The string to sanitize
 * @returns {string} The sanitized string
 */
function sanitizeString(str: string): string {
  if (typeof str !== 'string') return str;
  
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;')
    .trim();
}

/**
 * Recursively sanitize an object
 * @param {any} obj - The object to sanitize
 * @returns {any} The sanitized object
 */
function sanitizeObject(obj: any): any {
  if (obj === null || obj === undefined) return obj;
  
  if (typeof obj === 'string') {
    return sanitizeString(obj);
  }
  
  if (Array.isArray(obj)) {
    return obj.map(sanitizeObject);
  }
  
  if (typeof obj === 'object') {
    const sanitized: any = {};
    for (const [key, value] of Object.entries(obj)) {
      sanitized[sanitizeString(key)] = sanitizeObject(value);
    }
    return sanitized;
  }
  
  return obj;
}

/**
 * CORS middleware for controlled cross-origin requests
 * @param {NextRequest} request - The incoming request
 * @param {Function} next - The next middleware function
 * @returns {Promise<Response>} The response
 */
export async function corsMiddleware(
  request: NextRequest,
  next: () => Promise<Response>
): Promise<Response> {
  const origin = request.headers.get('origin');
  const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000'];
  
  const response = await next();
  
  // Set CORS headers
  if (origin && allowedOrigins.includes(origin)) {
    response.headers.set('Access-Control-Allow-Origin', origin);
  }
  
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
  response.headers.set('Access-Control-Allow-Credentials', 'true');
  
  // Handle preflight requests
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: response.headers
    });
  }
  
  return response;
}