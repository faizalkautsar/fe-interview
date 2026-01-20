/**
 * Data Transformation Utilities
 * 
 * This module provides utility functions for transforming and formatting
 * data in the Insurance Claims Management System. It handles type conversions,
 * data validation, and display formatting for claims data.
 * 
 * Features:
 * - Safe type conversions with fallback values
 * - Currency formatting for monetary values
 * - Date formatting and validation
 * - API data transformation for consistent types
 * - Error-resistant data handling
 * 
 * @fileoverview Data transformation and formatting utilities
 */

import type { Claim } from '../types';

/**
 * Transforms API data to ensure proper data types
 * 
 * The API returns string values for amounts, but we need numbers for calculations.
 * This function safely converts string amounts to numbers while preserving
 * the original data structure.
 * 
 * @param apiData - Raw API data array
 * @returns Array of properly typed Claim objects
 * 
 * @example
 * ```typescript
 * const claims = transformClaimData(apiResponse);
 * // Now claims[0].amount is a number instead of string
 * ```
 */
export const transformClaimData = (apiData: unknown[]): Claim[] => {
  return apiData.map((item: unknown) => {
    const claimItem = item as Record<string, unknown>;
    return {
      ...claimItem,
      amount: typeof claimItem.amount === 'string' ? parseFloat(claimItem.amount) : claimItem.amount,
      processingFee: typeof claimItem.processingFee === 'string' ? parseFloat(claimItem.processingFee) : claimItem.processingFee,
    } as Claim;
  });
};

/**
 * Safely converts a value to a number for calculations
 * 
 * This function handles various input types and provides a safe fallback
 * to prevent NaN errors in calculations.
 * 
 * @param value - Value to convert to number
 * @returns Safe number value (0 if conversion fails)
 * 
 * @example
 * ```typescript
 * safeToNumber("123.45") // Returns 123.45
 * safeToNumber(null)      // Returns 0
 * safeToNumber("invalid") // Returns 0
 * ```
 */
export const safeToNumber = (value: string | number | undefined | null): number => {
  if (value === null || value === undefined) return 0;
  if (typeof value === 'number') return value;
  if (typeof value === 'string') {
    const parsed = parseFloat(value);
    return isNaN(parsed) ? 0 : parsed;
  }
  return 0;
};

/**
 * Formats currency values for display
 * 
 * Converts numeric or string values to properly formatted currency strings
 * with dollar sign and two decimal places.
 * 
 * @param value - Value to format as currency
 * @returns Formatted currency string
 * 
 * @example
 * ```typescript
 * formatCurrency(123.45)  // Returns "$123.45"
 * formatCurrency("100")   // Returns "$100.00"
 * formatCurrency(null)    // Returns "$0.00"
 * ```
 */
export const formatCurrency = (value: string | number | undefined | null): string => {
  const numValue = safeToNumber(value);
  return `$${numValue.toFixed(2)}`;
};

/**
 * Safely converts a string to a Date object
 * 
 * Handles various date formats and provides a fallback to prevent
 * invalid date errors.
 * 
 * @param value - Value to convert to Date
 * @returns Valid Date object (current date if conversion fails)
 * 
 * @example
 * ```typescript
 * safeToDate("2023-12-01")     // Returns Date object
 * safeToDate("invalid-date")   // Returns current date
 * safeToDate(null)             // Returns current date
 * ```
 */
export const safeToDate = (value: string | Date | undefined | null): Date => {
  if (value instanceof Date) return value;
  if (!value) return new Date();
  
  const date = new Date(value);
  return isNaN(date.getTime()) ? new Date() : date;
};

/**
 * Formats date values for display
 * 
 * Converts date values to localized date strings for user-friendly display.
 * 
 * @param value - Date value to format
 * @returns Formatted date string
 * 
 * @example
 * ```typescript
 * formatDate("2023-12-01")     // Returns "12/1/2023" (US locale)
 * formatDate(new Date())        // Returns current date formatted
 * formatDate(null)              // Returns current date formatted
 * ```
 */
export const formatDate = (value: string | Date | undefined | null): string => {
  const date = safeToDate(value);
  return date.toLocaleDateString();
};
