/**
 * Page Header Component
 * 
 * A reusable page header component that provides consistent page navigation
 * and action buttons across the Insurance Claims Management System.
 * 
 * Features:
 * - Responsive design with mobile-first approach
 * - Optional back button with customizable navigation
 * - Flexible action buttons area
 * - Consistent typography and spacing
 * - Material-UI integration with responsive styles
 * 
 * @component
 */

import React from 'react';
import { Box, Typography, Stack, Button } from '@mui/material';
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { responsiveStyles } from '../../lib/utils/responsiveStyles';

/**
 * Props for the PageHeader component
 */
interface PageHeaderProps {
  /** Page title to display */
  title: string;
  /** Whether to show the back button */
  showBackButton?: boolean;
  /** Path to navigate to when back button is clicked */
  backPath?: string;
  /** Action buttons or elements to display on the right side */
  actions?: React.ReactNode;
}

/**
 * Page header component with navigation and actions
 * 
 * This component provides a consistent header layout for pages with optional
 * back navigation and action buttons. It uses responsive design patterns to
 * ensure good user experience across all device sizes.
 * 
 * @param props - PageHeader component props
 * @returns JSX element containing the page header
 * 
 * @example
 * ```typescript
 * <PageHeader
 *   title="Create New Claim"
 *   showBackButton
 *   backPath="/claims"
 *   actions={
 *     <Button variant="contained" onClick={handleSave}>
 *       Save Claim
 *     </Button>
 *   }
 * />
 * ```
 */
export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  showBackButton = false,
  backPath = '/',
  actions,
}) => {
  const navigate = useNavigate();

  /**
   * Handle back button click navigation
   */
  const handleBack = (): void => {
    navigate(backPath);
  };

  return (
    <Box 
      display="flex" 
      justifyContent="space-between" 
      {...responsiveStyles.flexStartToCenter}
      {...responsiveStyles.columnToRowFlex}
      gap={2}
      mb={3}
    >
      {/* Left side: Back button and title */}
      <Box display="flex" alignItems="center" gap={2}>
        {showBackButton && (
          <Button
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            onClick={handleBack}
            sx={responsiveStyles.fullWidthMobileMd}
          >
            Back
          </Button>
        )}
        <Typography variant="h4" component="h1">
          {title}
        </Typography>
      </Box>
      
      {/* Right side: Action buttons */}
      {actions && (
        <Stack 
          {...responsiveStyles.columnToRowSm} 
          spacing={2}
          sx={responsiveStyles.fullWidthMobileMd}
        >
          {actions}
        </Stack>
      )}
    </Box>
  );
};
