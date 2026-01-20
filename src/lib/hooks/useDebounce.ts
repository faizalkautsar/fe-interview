/**
 * Custom Hook for Debouncing Values
 * 
 * This hook provides a debounced value that delays updating until after
 * a specified delay period has passed since the last change. This is
 * particularly useful for search inputs to avoid excessive API calls.
 * 
 * @param value - The value to debounce
 * @param delay - The delay in milliseconds (default: 300ms)
 * @returns The debounced value
 * 
 * @example
 * ```typescript
 * const [searchQuery, setSearchQuery] = useState('');
 * const debouncedSearchQuery = useDebounce(searchQuery, 500);
 * 
 * // Use debouncedSearchQuery for API calls
 * useEffect(() => {
 *   if (debouncedSearchQuery) {
 *     // Make API call
 *   }
 * }, [debouncedSearchQuery]);
 * ```
 */

import { useState, useEffect } from 'react';

export function useDebounce<T>(value: T, delay: number = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}
