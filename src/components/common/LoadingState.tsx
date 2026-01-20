/**
 * Loading State Component
 * 
 * A reusable loading indicator component that provides consistent loading
 * states across the Insurance Claims Management System.
 * 
 * Features:
 * - Customizable loading message
 * - Adjustable spinner size
 * - Flexible height options
 * - Centered layout with proper spacing
 * - Material-UI integration
 * 
 * @component
 */

import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';

/**
 * Props for the LoadingState component
 */
interface LoadingStateProps {
  /** Loading message to display */
  message?: string;
  /** Size of the circular progress indicator */
  size?: number;
  /** Height of the loading container */
  height?: string | number;
}

/**
 * Loading state component with customizable message and size
 * 
 * This component provides a consistent loading experience with a circular
 * progress indicator and optional message. It's designed to be used
 * throughout the application for various loading states.
 * 
 * @param props - LoadingState component props
 * @returns JSX element containing the loading state
 * 
 * @example
 * ```typescript
 * <LoadingState 
 *   message="Loading claims..." 
 *   size={60} 
 *   height="300px" 
 * />
 * ```
 */
export const LoadingState: React.FC<LoadingStateProps> = ({
  message = "Loading...",
  size = 40,
  height = "200px",
}) => {
  return (
    <Box
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      height={height}
      gap={2}
    >
      <CircularProgress size={size} />
      <Typography variant="body2" color="text.secondary">
        {message}
      </Typography>
    </Box>
  );
};
