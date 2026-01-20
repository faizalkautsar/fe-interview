/**
 * Form Layout Components
 * 
 * Reusable form layout components that provide consistent structure and spacing
 * for forms across the Insurance Claims Management System.
 * 
 * Components:
 * - FormSection: Groups related form fields with optional title and divider
 * - FormRow: Arranges form fields in a responsive row layout
 * - FormFieldWrapper: Wraps individual form fields with flexible sizing
 * 
 * Features:
 * - Responsive design with mobile-first approach
 * - Consistent spacing and typography
 * - Flexible layout options
 * - Material-UI integration
 * 
 * @fileoverview Form layout components for consistent form structure
 */

import React from 'react';
import { Box, Stack, Divider, Typography } from '@mui/material';
import { responsiveStyles } from '../../lib/utils/responsiveStyles';

/**
 * Props for the FormSection component
 */
interface FormSectionProps {
  /** Optional section title */
  title?: string;
  /** Form fields and elements to display */
  children: React.ReactNode;
  /** Spacing between form elements */
  spacing?: number;
  /** Whether to show a divider after the section */
  showDivider?: boolean;
}

/**
 * Form section component for grouping related form fields
 * 
 * This component provides a consistent way to organize form fields into
 * logical sections with optional titles and dividers.
 * 
 * @param props - FormSection component props
 * @returns JSX element containing the form section
 * 
 * @example
 * ```typescript
 * <FormSection title="Personal Information" showDivider>
 *   <FormField name="firstName" control={control} label="First Name" />
 *   <FormField name="lastName" control={control} label="Last Name" />
 * </FormSection>
 * ```
 */
export const FormSection: React.FC<FormSectionProps> = ({
  title,
  children,
  spacing = 3,
  showDivider = false,
}) => {
  return (
    <>
      {title && (
        <Typography variant="h6" component="h2" gutterBottom>
          {title}
        </Typography>
      )}
      
      <Stack spacing={spacing}>
        {children}
      </Stack>
      
      {showDivider && <Divider sx={{ my: 3 }} />}
    </>
  );
};

/**
 * Props for the FormRow component
 */
interface FormRowProps {
  /** Form fields to arrange in a row */
  children: React.ReactNode;
  /** Spacing between fields */
  spacing?: number;
}

/**
 * Form row component for arranging form fields horizontally
 * 
 * This component arranges form fields in a responsive row layout that
 * stacks vertically on mobile devices and horizontally on larger screens.
 * 
 * @param props - FormRow component props
 * @returns JSX element containing the form row
 * 
 * @example
 * ```typescript
 * <FormRow spacing={3}>
 *   <FormFieldWrapper flex={1}>
 *     <FormField name="firstName" control={control} label="First Name" />
 *   </FormFieldWrapper>
 *   <FormFieldWrapper flex={1}>
 *     <FormField name="lastName" control={control} label="Last Name" />
 *   </FormFieldWrapper>
 * </FormRow>
 * ```
 */
export const FormRow: React.FC<FormRowProps> = ({
  children,
  spacing = 2,
}) => {
  return (
    <Box 
      display="flex" 
      gap={spacing}
      {...responsiveStyles.columnToRowFlex}
    >
      {children}
    </Box>
  );
};

/**
 * Props for the FormFieldWrapper component
 */
interface FormFieldWrapperProps {
  /** Form field to wrap */
  children: React.ReactNode;
  /** Flex grow value for sizing */
  flex?: number;
}

/**
 * Form field wrapper component for flexible field sizing
 * 
 * This component wraps individual form fields and provides flexible
 * sizing options within form rows.
 * 
 * @param props - FormFieldWrapper component props
 * @returns JSX element containing the wrapped form field
 * 
 * @example
 * ```typescript
 * <FormFieldWrapper flex={2}>
 *   <FormField name="description" control={control} label="Description" multiline />
 * </FormFieldWrapper>
 * ```
 */
export const FormFieldWrapper: React.FC<FormFieldWrapperProps> = ({
  children,
  flex = 1,
}) => {
  return (
    <Box flex={flex}>
      {children}
    </Box>
  );
};
