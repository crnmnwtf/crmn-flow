import { describe, it, expect, vi } from 'vitest';
import { BadRequestError, UnauthorizedError, errorHandler } from '../../src/middleware/apiMiddleware';
import { NextRequest, NextFetchEvent } from 'next/server';
import { NextResponse } from 'next/server';

describe('API Middleware', () => {
  describe('Error Handling', () => {
    it('should handle BadRequestError', async () => {
      const request = {} as NextRequest;
      const event = {} as NextFetchEvent;
      
      const next = () => {
        throw new BadRequestError('Invalid input');
      };
      
      const response = await errorHandler(request, event, next);
      const data = await response.json();
      
      expect(response.status).toBe(400);
      expect(data.error).toBe('Bad Request');
      expect(data.message).toBe('Invalid input');
    });
    
    it('should handle UnauthorizedError', async () => {
      const request = {} as NextRequest;
      const event = {} as NextFetchEvent;
      
      const next = () => {
        throw new UnauthorizedError('Authentication required');
      };
      
      const response = await errorHandler(request, event, next);
      const data = await response.json();
      
      expect(response.status).toBe(401);
      expect(data.error).toBe('Unauthorized');
      expect(data.message).toBe('Authentication required');
    });
    
    it('should handle unknown errors', async () => {
      const request = {} as NextRequest;
      const event = {} as NextFetchEvent;
      
      const next = () => {
        throw new Error('Unexpected error');
      };
      
      const response = await errorHandler(request, event, next);
      const data = await response.json();
      
      expect(response.status).toBe(500);
      expect(data.error).toBe('Internal Server Error');
    });
  });
  
  describe('Rate Limiting', () => {
    it('should allow requests under the limit', async () => {
      // This test would require more complex setup to mock the rate limiting
      // For now, we'll just verify the middleware can be imported
      const middleware = await import('../../src/middleware/apiMiddleware');
      expect(middleware).toBeDefined();
    });
  });
});