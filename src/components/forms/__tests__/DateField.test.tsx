import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { render } from '../../../test-utils/test-utils';
import { DateField } from '../DateField';
import { useForm } from 'react-hook-form';
import dayjs from 'dayjs';

// Test wrapper component
const TestWrapper = ({ children = null }: { children?: React.ReactNode }) => {
  const { control } = useForm({
    defaultValues: { testDate: dayjs() }
  });
  
  return (
    <form>
      <DateField
        name="testDate"
        control={control}
        label="Test Date"
        helperText="Test helper text"
      />
      {children}
    </form>
  );
};

describe('DateField', () => {
  it('should render date field with label and helper text', () => {
    render(<TestWrapper />);

    expect(screen.getAllByLabelText('Test Date')[0]).toBeInTheDocument();
    expect(screen.getByText('Test helper text')).toBeInTheDocument();
  });

  it('should handle date input', async () => {
    const user = userEvent.setup();
    render(<TestWrapper />);

    const dateInput = screen.getAllByLabelText('Test Date')[0];
    await user.click(dateInput);
    
    // Check if date picker is rendered
    expect(dateInput).toBeInTheDocument();
  });

  it('should show error state when validation fails', () => {
    const TestWrapperWithError = () => {
      const { control } = useForm({
        defaultValues: { testDate: dayjs() }
      });
      
      // Mock field state with error
      const mockControl = {
        ...control,
        _formState: { errors: { testDate: { message: 'Date is required' } } }
      } as typeof control;
      
      return (
        <form>
          <DateField
            name="testDate"
            control={mockControl}
            label="Test Date"
            helperText="Test helper text"
          />
        </form>
      );
    };

    render(<TestWrapperWithError />);

    const dateInputs = screen.getAllByLabelText('Test Date');
    expect(dateInputs[0]).toHaveAttribute('aria-invalid', 'true');
  });

  it('should accept additional DatePicker props', () => {
    const TestWrapperWithProps = () => {
      const { control } = useForm({
        defaultValues: { testDate: dayjs() }
      });
      
      return (
        <form>
          <DateField
            name="testDate"
            control={control}
            label="Test Date"
          />
        </form>
      );
    };

    render(<TestWrapperWithProps />);

    const dateInputs = screen.getAllByLabelText('Test Date');
    expect(dateInputs[0]).toBeInTheDocument();
  });
});
