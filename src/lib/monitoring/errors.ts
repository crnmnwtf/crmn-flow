import { logger } from '@/lib/logging/logger';

/**
 * Interface for error reports
 */
export interface ErrorReport {
  id: string;
  timestamp: number;
  message: string;
  stack?: string;
  endpoint?: string;
  userId?: string;
  userAgent?: string;
  metadata?: Record<string, any>;
}

/**
 * Error tracking class
 */
class ErrorTracker {
  private errors: ErrorReport[] = [];
  private readonly MAX_ERRORS = 1000; // Keep only last 1000 errors

  /**
   * Report an error
   * @param {ErrorReport} error - The error to report
   */
  reportError(error: ErrorReport): void {
    // Add timestamp if not provided
    const errorReport: ErrorReport = {
      ...error,
      timestamp: error.timestamp || Date.now()
    };

    // Add to errors array
    this.errors.push(errorReport);

    // Trim array if it exceeds maximum size
    if (this.errors.length > this.MAX_ERRORS) {
      this.errors = this.errors.slice(-this.MAX_ERRORS);
    }

    // Log the error
    logger.error(error.message, {
      errorId: error.id,
      endpoint: error.endpoint,
      userId: error.userId,
      stack: error.stack
    });

    // In a production environment, you might send this to an external service
    // like Sentry, Bugsnag, or a custom error tracking API
  }

  /**
   * Report an unhandled error
   * @param {Error} error - The error
   * @param {string} endpoint - The endpoint where the error occurred
   * @param {string} userId - The user ID (if available)
   */
  reportUnhandledError(error: Error, endpoint?: string, userId?: string): void {
    const errorReport: ErrorReport = {
      id: this.generateErrorId(),
      timestamp: Date.now(),
      message: error.message,
      stack: error.stack,
      endpoint,
      userId
    };

    this.reportError(errorReport);
  }

  /**
   * Get error statistics
   * @returns {Object} Error statistics
   */
  getErrorStats(): any {
    if (this.errors.length === 0) return {};

    // Group errors by endpoint
    const endpointErrors: Record<string, number> = {};
    const errorTypes: Record<string, number> = {};

    this.errors.forEach(error => {
      // Count by endpoint
      if (error.endpoint) {
        endpointErrors[error.endpoint] = (endpointErrors[error.endpoint] || 0) + 1;
      }

      // Count by error type (first line of message)
      const errorType = error.message.split('\n')[0] || 'Unknown Error';
      errorTypes[errorType] = (errorTypes[errorType] || 0) + 1;
    });

    return {
      totalErrors: this.errors.length,
      mostCommonEndpoints: this.sortObjectByValue(endpointErrors).slice(0, 5),
      mostCommonErrorTypes: this.sortObjectByValue(errorTypes).slice(0, 5)
    };
  }

  /**
   * Get recent errors
   * @param {number} limit - Number of errors to return
   * @returns {ErrorReport[]} Recent errors
   */
  getRecentErrors(limit: number = 10): ErrorReport[] {
    return this.errors.slice(-limit).reverse();
  }

  /**
   * Clear all errors
   */
  clearErrors(): void {
    this.errors = [];
  }

  /**
   * Generate a unique error ID
   * @returns {string} Unique error ID
   */
  private generateErrorId(): string {
    return 'err_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  /**
   * Sort object by value in descending order
   * @param {Record<string, number>} obj - Object to sort
   * @returns {Array} Sorted array of [key, value] pairs
   */
  private sortObjectByValue(obj: Record<string, number>): [string, number][] {
    return Object.entries(obj).sort((a, b) => b[1] - a[1]);
  }
}

// Export singleton instance
export const errorTracker = new ErrorTracker();