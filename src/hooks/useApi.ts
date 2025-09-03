import { useState, useEffect, useCallback } from 'react';

interface UseApiOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  headers?: Record<string, string>;
  body?: any;
  manual?: boolean; // If true, doesn't fetch on mount
}

interface UseApiResult<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

/**
 * Custom hook for API data fetching with loading and error states
 * @template T - Type of data to fetch
 * @param {string} url - API endpoint URL
 * @param {UseApiOptions} options - Fetch options
 * @returns {UseApiResult<T>} Fetch result
 */
export function useApi<T>(
  url: string,
  options: UseApiOptions = {}
): UseApiResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(!options.manual);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const config: RequestInit = {
        method: options.method || 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...options.headers
        }
      };
      
      if (options.body) {
        config.body = JSON.stringify(options.body);
      }
      
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, [url, options]);

  useEffect(() => {
    if (!options.manual) {
      fetchData();
    }
  }, [fetchData, options.manual]);

  return { data, loading, error, refetch: fetchData };
}

/**
 * Custom hook for real-time data subscription using Socket.IO
 * @template T - Type of data to subscribe to
 * @param {string} event - Socket.IO event name
 * @param {(data: T) => void} callback - Callback function to handle data
 * @returns {() => void} Unsubscribe function
 */
export function useSocket<T>(
  event: string,
  callback: (data: T) => void
): () => void {
  useEffect(() => {
    // In a real implementation, you would use your Socket.IO client
    // For now, we'll simulate with a mock implementation
    
    // Example of how you would implement this:
    /*
    const socket = getSocket(); // Your Socket.IO client instance
    socket.on(event, callback);
    
    // Cleanup function
    return () => {
      socket.off(event, callback);
    };
    */
    
    // Mock implementation for demonstration
    console.log(`Subscribed to event: ${event}`);
    
    // Return cleanup function
    return () => {
      console.log(`Unsubscribed from event: ${event}`);
    };
  }, [event, callback]);
  
  // Return a no-op function for the mock implementation
  return () => {};
}

export default useApi;