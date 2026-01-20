/**
 * Generic Form Field Component
 * 
 * A reusable form field component that integrates Material-UI TextField with
 * React Hook Form for consistent form handling across the application.
 * 
 * Features:
 * - Type-safe integration with React Hook Form
 * - Automatic error handling and display
 * - Consistent styling with Material-UI
 * - Support for all TextField props
 * - Built-in validation error display
 * 
 * @component
 * @template T - The form data type
 */

import React from 'react';
import { TextField, type TextFieldProps } from '@mui/material';
import { Controller, type Control, type FieldPath, type FieldValues } from 'react-hook-form';

/**
 * Props for the FormField component
 * 
 * @template T - The form data type
 */
interface FormFieldProps<T extends FieldValues> extends Omit<TextFieldProps, 'name'> {
  /** Field name for React Hook Form */
  name: FieldPath<T>;
  /** React Hook Form control object */
  control: Control<T>;
  /** Field label text */
  label: string;
  /** Optional helper text to display when no error */
  helperText?: string;
}

/**
 * Generic form field component with React Hook Form integration
 * 
 * This component wraps Material-UI TextField with React Hook Form's Controller
 * to provide seamless form integration with automatic error handling.
 * 
 * @param props - FormField component props
 * @returns JSX element containing the form field
 * 
 * @example
 * ```typescript
 * <FormField
 *   name="holder"
 *   control={control}
 *   label="Policy Holder Name"
 *   helperText="Enter the full name of the policy holder"
 *   required
 * />
 * ```
 */
export const FormField = React.memo(<T extends FieldValues>({
  name,
  control,
  label,
  helperText,
  ...textFieldProps
}: FormFieldProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <TextField
          {...field}
          {...textFieldProps}
          label={label}
          fullWidth
          error={!!error}
          helperText={error?.message || helperText}
        />
      )}
    />
  );
}) as <T extends FieldValues>(props: FormFieldProps<T>) => React.JSX.Element;
