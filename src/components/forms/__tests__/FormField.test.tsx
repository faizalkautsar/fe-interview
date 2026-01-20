import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { render } from '../../../test-utils/test-utils';
import { FormField } from '../FormField';
import { useForm } from 'react-hook-form';

// Test wrapper component
const TestWrapper = ({ children = null }: { children?: React.ReactNode }) => {
  const { control } = useForm({
    defaultValues: { testField: '' }
  });
  
  return (
    <form>
      <FormField
        name="testField"
        control={control}
        label="Test Field"
        helperText="Test helper text"
      />
      {children}
    </form>
  );
};

describe('FormField', () => {
  it('should render form field with label and helper text', () => {
    render(<TestWrapper />);

    expect(screen.getByLabelText('Test Field')).toBeInTheDocument();
    expect(screen.getByText('Test helper text')).toBeInTheDocument();
  });

  it('should handle user input', async () => {
    const user = userEvent.setup();
    render(<TestWrapper />);

    const input = screen.getByLabelText('Test Field');
    await user.type(input, 'test value');

    expect(input).toHaveValue('test value');
  });

  it('should show error state when validation fails', () => {
    const TestWrapperWithError = () => {
      const { control } = useForm({
        defaultValues: { testField: '' }
      });
      
      // Mock field state with error
      const mockControl = {
        ...control,
        _formState: { errors: { testField: { message: 'Field is required' } } }
      } as typeof control;
      
      return (
        <form>
          <FormField
            name="testField"
            control={mockControl}
            label="Test Field"
            helperText="Test helper text"
          />
        </form>
      );
    };

    render(<TestWrapperWithError />);

    const input = screen.getByLabelText('Test Field');
    expect(input).toHaveAttribute('aria-invalid', 'true');
  });

  it('should accept additional TextField props', () => {
    const TestWrapperWithProps = () => {
      const { control } = useForm({
        defaultValues: { testField: '' }
      });
      
      return (
        <form>
          <FormField
            name="testField"
            control={control}
            label="Test Field"
            placeholder="Enter test value"
            type="email"
          />
        </form>
      );
    };

    render(<TestWrapperWithProps />);

    const input = screen.getByLabelText('Test Field');
    expect(input).toHaveAttribute('type', 'email');
    expect(input).toHaveAttribute('placeholder', 'Enter test value');
  });
});
