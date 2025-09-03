import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GET, POST } from '../src/app/api/campaigns/route';
import { NextRequest } from 'next/server';
import { db } from '@/lib/db';

// Mock the database
vi.mock('@/lib/db', () => ({
  db: {
    campaign: {
      findMany: vi.fn(),
      count: vi.fn(),
      create: vi.fn()
    },
    $transaction: vi.fn()
  }
}));

// Mock the logger
vi.mock('@/lib/logging/logger', () => ({
  logger: {
    apiRequest: vi.fn(),
    apiResponse: vi.fn(),
    error: vi.fn()
  }
}));

describe('Campaigns API', () => {
  beforeEach(() => {
    // Clear all mocks before each test
    vi.clearAllMocks();
  });

  describe('GET /api/campaigns', () => {
    it('should fetch campaigns successfully', async () => {
      // Mock the database response
      const mockCampaigns = [
        {
          id: '1',
          name: 'Test Campaign',
          description: 'Test Description',
          startDate: new Date(),
          endDate: new Date(),
          budget: 1000,
          status: 'ACTIVE',
          targetAudience: 'Test Audience',
          channels: '[]',
          createdAt: new Date(),
          updatedAt: new Date(),
          metrics: []
        }
      ];

      (db.campaign.findMany as jest.Mock).mockResolvedValue(mockCampaigns);
      (db.campaign.count as jest.Mock).mockResolvedValue(1);

      // Create a mock request
      const request = new Request('http://localhost:3000/api/campaigns', {
        method: 'GET'
      }) as unknown as NextRequest;

      // Call the GET function
      const response = await GET(request);
      const data = await response.json();

      // Assertions
      expect(response.status).toBe(200);
      expect(data.data).toEqual(mockCampaigns);
      expect(data.pagination).toEqual({
        page: 1,
        limit: 10,
        total: 1,
        pages: 1
      });
    });

    it('should handle database errors', async () => {
      // Mock a database error
      (db.campaign.findMany as jest.Mock).mockRejectedValue(new Error('Database error'));

      // Create a mock request
      const request = new Request('http://localhost:3000/api/campaigns', {
        method: 'GET'
      }) as unknown as NextRequest;

      // Call the GET function
      const response = await GET(request);
      const data = await response.json();

      // Assertions
      expect(response.status).toBe(500);
      expect(data.error).toBe('Failed to fetch campaigns');
    });
  });

  describe('POST /api/campaigns', () => {
    it('should create a campaign successfully', async () => {
      // Mock the database response
      const mockCampaign = {
        id: '1',
        name: 'New Campaign',
        description: 'New Description',
        startDate: new Date(),
        endDate: new Date(),
        budget: 2000,
        status: 'PLANNING',
        targetAudience: 'New Audience',
        channels: '[]',
        createdAt: new Date(),
        updatedAt: new Date(),
        metrics: []
      };

      (db.campaign.create as jest.Mock).mockResolvedValue(mockCampaign);

      // Create a mock request
      const request = new Request('http://localhost:3000/api/campaigns', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: 'New Campaign',
          description: 'New Description',
          startDate: new Date().toISOString(),
          endDate: new Date(Date.now() + 86400000).toISOString(), // 1 day later
          budget: 2000,
          targetAudience: 'New Audience',
          channels: ['social', 'email']
        })
      }) as unknown as NextRequest;

      // Call the POST function
      const response = await POST(request);
      const data = await response.json();

      // Assertions
      expect(response.status).toBe(201);
      expect(data).toEqual(mockCampaign);
    });

    it('should validate required fields', async () => {
      // Create a mock request with missing required fields
      const request = new Request('http://localhost:3000/api/campaigns', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          // Missing name which is required
          description: 'New Description',
          startDate: new Date().toISOString(),
          endDate: new Date(Date.now() + 86400000).toISOString(),
          budget: 2000
        })
      }) as unknown as NextRequest;

      // Call the POST function
      const response = await POST(request);
      const data = await response.json();

      // Assertions
      expect(response.status).toBe(400);
      expect(data.error).toBe('Validation Error');
    });
  });
});