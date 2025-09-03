import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { logger, LogLevel } from '../../src/lib/logging/logger';
import fs from 'fs';

// Mock fs module
vi.mock('fs');

describe('Logger', () => {
  beforeEach(() => {
    // Clear all mocks before each test
    vi.clearAllMocks();
  });
  
  afterEach(() => {
    // Reset any environment variables
    delete process.env.LOG_LEVEL;
  });
  
  it('should log messages at the correct levels', () => {
    // Mock file system operations
    (fs.existsSync as jest.Mock).mockReturnValue(true);
    (fs.appendFileSync as jest.Mock).mockImplementation(() => {});
    
    // Spy on console methods
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const consoleWarnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const consoleInfoSpy = vi.spyOn(console, 'info').mockImplementation(() => {});
    
    // Test error logging
    logger.error('Test error message');
    expect(consoleErrorSpy).toHaveBeenCalledWith(expect.stringContaining('[ERROR]'), expect.stringContaining('Test error message'));
    
    // Test warning logging
    logger.warn('Test warning message');
    expect(consoleWarnSpy).toHaveBeenCalledWith(expect.stringContaining('[WARN]'), expect.stringContaining('Test warning message'));
    
    // Test info logging
    logger.info('Test info message');
    expect(consoleInfoSpy).toHaveBeenCalledWith(expect.stringContaining('[INFO]'), expect.stringContaining('Test info message'));
    
    // Restore console methods
    consoleErrorSpy.mockRestore();
    consoleWarnSpy.mockRestore();
    consoleInfoSpy.mockRestore();
  });
  
  it('should respect log levels', () => {
    // Set log level to warn
    process.env.LOG_LEVEL = 'warn';
    
    // Mock file system operations
    (fs.existsSync as jest.Mock).mockReturnValue(true);
    (fs.appendFileSync as jest.Mock).mockImplementation(() => {});
    
    // Spy on console methods
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const consoleWarnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const consoleInfoSpy = vi.spyOn(console, 'info').mockImplementation(() => {});
    const consoleDebugSpy = vi.spyOn(console, 'debug').mockImplementation(() => {});
    
    // Test that info and debug messages are not logged
    logger.info('Test info message');
    logger.debug('Test debug message');
    expect(consoleInfoSpy).not.toHaveBeenCalled();
    expect(consoleDebugSpy).not.toHaveBeenCalled();
    
    // Test that error and warn messages are still logged
    logger.error('Test error message');
    logger.warn('Test warning message');
    expect(consoleErrorSpy).toHaveBeenCalledWith(expect.stringContaining('[ERROR]'), expect.stringContaining('Test error message'));
    expect(consoleWarnSpy).toHaveBeenCalledWith(expect.stringContaining('[WARN]'), expect.stringContaining('Test warning message'));
    
    // Restore console methods
    consoleErrorSpy.mockRestore();
    consoleWarnSpy.mockRestore();
    consoleInfoSpy.mockRestore();
    consoleDebugSpy.mockRestore();
  });
  
  it('should write to file', () => {
    // Mock file system operations
    (fs.existsSync as jest.Mock).mockReturnValue(true);
    (fs.appendFileSync as jest.Mock).mockImplementation(() => {});
    
    logger.info('Test file log');
    
    expect(fs.appendFileSync).toHaveBeenCalled();
  });
});