import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { render } from '../../../test-utils/test-utils';
import { ErrorState } from '../ErrorState';

describe('ErrorState', () => {
  it('should render error message as string', () => {
    render(<ErrorState error="Test error message" />);

    expect(screen.getByText('Test error message')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('should render error message from Error object', () => {
    const error = new Error('Test error from Error object');
    render(<ErrorState error={error} />);

    expect(screen.getByText('Test error from Error object')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('should render retry button when onRetry is provided', () => {
    const onRetry = jest.fn();
    render(<ErrorState error="Test error" onRetry={onRetry} />);

    expect(screen.getByText('Retry')).toBeInTheDocument();
  });

  it('should call onRetry when retry button is clicked', async () => {
    const user = userEvent.setup();
    const onRetry = jest.fn();
    
    render(<ErrorState error="Test error" onRetry={onRetry} />);

    const retryButton = screen.getByText('Retry');
    await user.click(retryButton);

    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('should render custom retry label', () => {
    const onRetry = jest.fn();
    render(<ErrorState error="Test error" onRetry={onRetry} retryLabel="Try Again" />);

    expect(screen.getByText('Try Again')).toBeInTheDocument();
  });

  it('should handle null error gracefully', () => {
    render(<ErrorState error={null} />);

    expect(screen.getByText('An error occurred')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('should not render retry button when onRetry is not provided', () => {
    render(<ErrorState error="Test error" />);

    expect(screen.queryByText('Retry')).not.toBeInTheDocument();
  });

  it('should render with error severity', () => {
    render(<ErrorState error="Test error" />);

    const alert = screen.getByRole('alert');
    expect(alert).toHaveClass('MuiAlert-colorError');
  });
});
