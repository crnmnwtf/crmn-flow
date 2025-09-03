import { NextResponse } from "next/server";
import { performanceMonitor } from "@/lib/monitoring/performance";
import { errorTracker } from "@/lib/monitoring/errors";
import { db } from "@/lib/db";

/**
 * Health check endpoint
 * @returns {NextResponse} Health status response
 */
export async function GET() {
  try {
    // Check database connectivity
    const dbHealth = await checkDatabaseHealth();
    
    // Get performance metrics
    const metrics = performanceMonitor.getMetrics();
    
    // Get error stats
    const errorStats = errorTracker.getErrorStats();
    
    // System health check
    const systemHealth = {
      uptime: process.uptime(),
      memory: process.memoryUsage(),
      cpu: process.cpuUsage()
    };
    
    const healthStatus = {
      status: "healthy",
      timestamp: new Date().toISOString(),
      system: systemHealth,
      database: dbHealth,
      metrics: metrics,
      errors: errorStats
    };
    
    return NextResponse.json(healthStatus);
  } catch (error: any) {
    const errorStatus = {
      status: "unhealthy",
      timestamp: new Date().toISOString(),
      error: error.message
    };
    
    return NextResponse.json(errorStatus, { status: 503 });
  }
}

/**
 * Check database health
 * @returns {Promise<Object>} Database health status
 */
async function checkDatabaseHealth(): Promise<any> {
  try {
    // Perform a simple database query to check connectivity
    await db.$queryRaw`SELECT 1`;
    
    return {
      status: "connected",
      timestamp: new Date().toISOString()
    };
  } catch (error: any) {
    return {
      status: "disconnected",
      error: error.message,
      timestamp: new Date().toISOString()
    };
  }
}