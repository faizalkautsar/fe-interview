/**
 * Error Messages Constants
 * 
 * This module provides centralized error messages for the Insurance Claims
 * Management System to ensure consistency across the application and reduce
 * code duplication.
 * 
 * Features:
 * - Standardized error message formats
 * - Centralized error message management
 * - Helper function for error message formatting
 * - Type-safe error message constants
 * 
 * @fileoverview Centralized error message constants and utilities
 */

/**
 * Standardized error messages for the application
 * 
 * All error messages follow a consistent format with descriptive prefixes
 * to help users understand the context of the error.
 */
export const ERROR_MESSAGES = {
  CREATE_CLAIM: 'Error creating claim:',
  FETCH_CLAIMS: 'Error fetching claims:',
  FETCH_POLICIES: 'Error fetching policies:',
  UPDATE_CLAIM: 'Error updating claim:',
  DELETE_CLAIM: 'Error deleting claim:',
  UNKNOWN_ERROR: 'Unknown error',
  NETWORK_ERROR: 'Network error occurred',
  VALIDATION_ERROR: 'Validation error',
} as const;

/**
 * Helper function to format error messages with consistent structure
 * 
 * This function combines a prefix (usually from ERROR_MESSAGES) with
 * the actual error details to create a complete error message.
 * 
 * @param prefix - The error message prefix (e.g., "Error creating claim:")
 * @param error - The error object or string containing details
 * @returns Formatted error message string
 * 
 * @example
 * ```typescript
 * formatErrorMessage(ERROR_MESSAGES.CREATE_CLAIM, "Invalid policy number")
 * // Returns: "Error creating claim: Invalid policy number"
 * ```
 */
export const formatErrorMessage = (prefix: string, error: string | Error): string => {
  const message = typeof error === 'string' ? error : error.message;
  return `${prefix} ${message}`;
};
