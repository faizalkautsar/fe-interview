/**
 * Date Field Component
 * 
 * A reusable date picker component that integrates Material-UI DatePicker with
 * React Hook Form for consistent date handling across the application.
 * 
 * Features:
 * - Type-safe integration with React Hook Form
 * - Automatic error handling and display
 * - Dayjs date adapter for consistent date handling
 * - Localization support
 * - Built-in validation error display
 * 
 * @component
 * @template T - The form data type
 */

import React from 'react';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { Controller, type Control, type FieldPath, type FieldValues } from 'react-hook-form';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

/**
 * Props for the DateField component
 * 
 * @template T - The form data type
 */
interface DateFieldProps<T extends FieldValues> {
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
 * Date field component with React Hook Form integration
 * 
 * This component wraps Material-UI DatePicker with React Hook Form's Controller
 * to provide seamless date input integration with automatic error handling.
 * Uses Dayjs as the date adapter for consistent date manipulation.
 * 
 * @param props - DateField component props
 * @returns JSX element containing the date field
 * 
 * @example
 * ```typescript
 * <DateField
 *   name="incidentDate"
 *   control={control}
 *   label="Incident Date"
 *   helperText="Select the date when the incident occurred"
 * />
 * ```
 */
export const DateField = React.memo(<T extends FieldValues>({
  name,
  control,
  label,
  helperText,
}: DateFieldProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            {...field}
            label={label}
            slotProps={{
              textField: {
                fullWidth: true,
                error: !!error,
                helperText: error?.message || helperText,
              },
            }}
          />
        </LocalizationProvider>
      )}
    />
  );
}) as <T extends FieldValues>(props: DateFieldProps<T>) => React.JSX.Element;
