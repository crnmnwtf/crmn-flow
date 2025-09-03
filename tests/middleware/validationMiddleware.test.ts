import { describe, it, expect } from 'vitest';
import { withValidation } from '../../src/middleware/validationMiddleware';
import { z } from 'zod';
import { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

describe('Validation Middleware', () => {
  it('should validate correct data', async () => {
    const schema = z.object({
      name: z.string().min(1),
      age: z.number().min(0)
    });
    
    const handler = (data: any) => {
      return NextResponse.json({ success: true, data });
    };
    
    const validatedHandler = withValidation(schema, handler);
    
    // Create a mock request
    const request = {
      method: 'POST',
      json: () => Promise.resolve({ name: 'John', age: 30 })
    } as unknown as NextRequest;
    
    const response = await validatedHandler(request);
    const data = await response.json();
    
    expect(response.status).toBe(200);
    expect(data.success).toBe(true);
    expect(data.data).toEqual({ name: 'John', age: 30 });
  });
  
  it('should reject invalid data', async () => {
    const schema = z.object({
      name: z.string().min(1),
      age: z.number().min(0)
    });
    
    const handler = (data: any) => {
      return NextResponse.json({ success: true, data });
    };
    
    const validatedHandler = withValidation(schema, handler);
    
    // Create a mock request with invalid data
    const request = {
      method: 'POST',
      json: () => Promise.resolve({ name: '', age: -5 }) // Invalid data
    } as unknown as NextRequest;
    
    const response = await validatedHandler(request);
    const data = await response.json();
    
    expect(response.status).toBe(400);
    expect(data.error).toBe('Validation Error');
  });
});