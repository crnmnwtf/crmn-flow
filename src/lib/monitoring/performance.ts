import { logger } from '@/lib/logging/logger';

/**
 * Interface for performance metrics
 */
export interface PerformanceMetrics {
  timestamp: number;
  endpoint: string;
  method: string;
  duration: number;
  statusCode?: number;
  userId?: string;
  userAgent?: string;
}

/**
 * Interface for system metrics
 */
export interface SystemMetrics {
  timestamp: number;
  memoryUsage: NodeJS.MemoryUsage;
  cpuUsage: NodeJS.CpuUsage;
  uptime: number;
}

/**
 * Performance monitoring class
 */
class PerformanceMonitor {
  private metrics: PerformanceMetrics[] = [];
  private systemMetrics: SystemMetrics[] = [];
  private readonly MAX_METRICS = 1000; // Keep only last 1000 metrics

  /**
   * Record an API request performance metric
   * @param {PerformanceMetrics} metric - The performance metric to record
   */
  recordApiMetric(metric: PerformanceMetrics): void {
    // Add to metrics array
    this.metrics.push({
      ...metric,
      timestamp: Date.now()
    });

    // Trim array if it exceeds maximum size
    if (this.metrics.length > this.MAX_METRICS) {
      this.metrics = this.metrics.slice(-this.MAX_METRICS);
    }

    // Log slow requests (> 1 second)
    if (metric.duration > 1000) {
      logger.warn('Slow API request detected', {
        endpoint: metric.endpoint,
        method: metric.method,
        duration: metric.duration,
        userId: metric.userId
      });
    }
  }

  /**
   * Record system metrics
   */
  recordSystemMetrics(): void {
    const metric: SystemMetrics = {
      timestamp: Date.now(),
      memoryUsage: process.memoryUsage(),
      cpuUsage: process.cpuUsage(),
      uptime: process.uptime()
    };

    this.systemMetrics.push(metric);

    // Trim array if it exceeds maximum size
    if (this.systemMetrics.length > this.MAX_METRICS) {
      this.systemMetrics = this.systemMetrics.slice(-this.MAX_METRICS);
    }

    // Log high memory usage
    const memoryUsage = metric.memoryUsage;
    const memoryPercent = (memoryUsage.heapUsed / memoryUsage.heapTotal) * 100;
    
    if (memoryPercent > 80) {
      logger.warn('High memory usage detected', {
        memoryPercent: memoryPercent.toFixed(2),
        heapUsed: Math.round(memoryUsage.heapUsed / 1024 / 1024) + 'MB',
        heapTotal: Math.round(memoryUsage.heapTotal / 1024 / 1024) + 'MB'
      });
    }
  }

  /**
   * Get API performance statistics
   * @returns {Object} Performance statistics
   */
  getApiStats(): any {
    if (this.metrics.length === 0) return {};

    // Calculate average response time
    const totalDuration = this.metrics.reduce((sum, metric) => sum + metric.duration, 0);
    const averageDuration = totalDuration / this.metrics.length;

    // Calculate 95th percentile
    const sortedDurations = [...this.metrics.map(m => m.duration)].sort((a, b) => a - b);
    const percentile95 = sortedDurations[Math.floor(sortedDurations.length * 0.95)];

    // Group by endpoint
    const endpointStats: Record<string, { count: number; averageDuration: number }> = {};
    
    this.metrics.forEach(metric => {
      const key = `${metric.method} ${metric.endpoint}`;
      if (!endpointStats[key]) {
        endpointStats[key] = { count: 0, averageDuration: 0 };
      }
      
      endpointStats[key].count += 1;
      endpointStats[key].averageDuration = (
        (endpointStats[key].averageDuration * (endpointStats[key].count - 1)) + metric.duration
      ) / endpointStats[key].count;
    });

    return {
      totalRequests: this.metrics.length,
      averageDuration: Math.round(averageDuration * 100) / 100,
      percentile95: Math.round(percentile95 * 100) / 100,
      endpointStats
    };
  }

  /**
   * Get system statistics
   * @returns {Object} System statistics
   */
  getSystemStats(): any {
    if (this.systemMetrics.length === 0) return {};

    const latest = this.systemMetrics[this.systemMetrics.length - 1];
    
    return {
      uptime: Math.round(latest.uptime),
      memoryUsage: {
        heapUsed: Math.round(latest.memoryUsage.heapUsed / 1024 / 1024) + 'MB',
        heapTotal: Math.round(latest.memoryUsage.heapTotal / 1024 / 1024) + 'MB',
        external: Math.round(latest.memoryUsage.external / 1024 / 1024) + 'MB'
      },
      cpuUsage: latest.cpuUsage
    };
  }

  /**
   * Get all metrics for reporting
   * @returns {Object} All metrics
   */
  getMetrics(): { api: any; system: any } {
    return {
      api: this.getApiStats(),
      system: this.getSystemStats()
    };
  }

  /**
   * Clear all metrics
   */
  clearMetrics(): void {
    this.metrics = [];
    this.systemMetrics = [];
  }
}

// Export singleton instance
export const performanceMonitor = new PerformanceMonitor();

// Periodically record system metrics
setInterval(() => {
  performanceMonitor.recordSystemMetrics();
}, 30000); // Every 30 seconds