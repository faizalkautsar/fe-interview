import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { render } from '../../../test-utils/test-utils';
import { setupTestMocks } from '../../../test-utils/mock-utils';
import WelcomeModal from '../WelcomeModal';

describe('WelcomeModal', () => {
  const mockOnClose = jest.fn();

  beforeEach(() => {
    setupTestMocks();
  });

  it('should render when open', () => {
    render(<WelcomeModal open={true} onClose={mockOnClose} />);

    expect(screen.getByText('🎉 Welcome to Claims Manager')).toBeInTheDocument();
    expect(screen.getByText('Admin Access Granted')).toBeInTheDocument();
    expect(screen.getByText('Get Started')).toBeInTheDocument();
  });

  it('should not render when closed', () => {
    render(<WelcomeModal open={false} onClose={mockOnClose} />);

    expect(screen.queryByText('🎉 Welcome to Claims Manager')).not.toBeInTheDocument();
  });

  it('should display all feature items', () => {
    render(<WelcomeModal open={true} onClose={mockOnClose} />);

    expect(screen.getByText('Claims Management')).toBeInTheDocument();
    expect(screen.getByText('Create Claims')).toBeInTheDocument();
    expect(screen.getByText('Advanced Filtering')).toBeInTheDocument();
    expect(screen.getByText('Smart Sorting')).toBeInTheDocument();
    expect(screen.getByText('Policy Lookup')).toBeInTheDocument();
    expect(screen.getByText('Date Validation')).toBeInTheDocument();
    expect(screen.getByText('Real-time Search')).toBeInTheDocument();
    expect(screen.getByText('Responsive Design')).toBeInTheDocument();
  });

  it('should call onClose when close button is clicked', async () => {
    const user = userEvent.setup();
    
    render(<WelcomeModal open={true} onClose={mockOnClose} />);

    const closeButton = screen.getByTestId('CloseIcon').closest('button');
    await user.click(closeButton!);

    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it('should call onClose when Get Started button is clicked', async () => {
    const user = userEvent.setup();
    
    render(<WelcomeModal open={true} onClose={mockOnClose} />);

    const getStartedButton = screen.getByText('Get Started');
    await user.click(getStartedButton);

    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it('should display pro tip section', () => {
    render(<WelcomeModal open={true} onClose={mockOnClose} />);

    expect(screen.getByText(/Pro Tip:/)).toBeInTheDocument();
    expect(screen.getByText(/Use the search and filter controls/)).toBeInTheDocument();
  });

  it('should have proper accessibility attributes', () => {
    render(<WelcomeModal open={true} onClose={mockOnClose} />);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
  });
});
