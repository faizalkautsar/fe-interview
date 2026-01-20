/**
 * Error State Component
 * 
 * A reusable error display component that provides consistent error handling
 * and retry functionality across the Insurance Claims Management System.
 * 
 * Features:
 * - Displays error messages in a user-friendly format
 * - Optional retry functionality with customizable button
 * - Handles both Error objects and string messages
 * - Material-UI Alert integration with proper styling
 * - Consistent error display patterns
 * 
 * @component
 */

import React from 'react';
import { Alert, Button, Box } from '@mui/material';
import { Refresh as RefreshIcon } from '@mui/icons-material';

/**
 * Props for the ErrorState component
 */
interface ErrorStateProps {
  /** Error object, string message, or null */
  error: Error | string | null;
  /** Optional retry function */
  onRetry?: () => void;
  /** Custom label for the retry button */
  retryLabel?: string;
}

/**
 * Error state component with optional retry functionality
 * 
 * This component provides a consistent way to display errors throughout
 * the application with optional retry functionality. It handles both
 * Error objects and string messages gracefully.
 * 
 * @param props - ErrorState component props
 * @returns JSX element containing the error state
 * 
 * @example
 * ```typescript
 * <ErrorState 
 *   error={error} 
 *   onRetry={() => refetch()} 
 *   retryLabel="Try Again" 
 * />
 * ```
 */
export const ErrorState: React.FC<ErrorStateProps> = ({
  error,
  onRetry,
  retryLabel = "Retry",
}) => {
  // Extract error message from Error object or use string directly
  const errorMessage = typeof error === 'string' ? error : error?.message || 'An error occurred';

  return (
    <Box sx={{ p: 2 }}>
      <Alert 
        severity="error" 
        action={
          onRetry && (
            <Button
              color="inherit"
              size="small"
              onClick={onRetry}
              startIcon={<RefreshIcon />}
            >
              {retryLabel}
            </Button>
          )
        }
      >
        {errorMessage}
      </Alert>
    </Box>
  );
};
