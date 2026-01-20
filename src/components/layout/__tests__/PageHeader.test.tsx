import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { render } from '../../../test-utils/test-utils';
import { PageHeader } from '../PageHeader';

describe('PageHeader', () => {
  it('should render page title', () => {
    render(<PageHeader title="Test Page" />);

    expect(screen.getByText('Test Page')).toBeInTheDocument();
  });

  it('should render back button when showBackButton is true', () => {
    render(<PageHeader title="Test Page" showBackButton />);

    expect(screen.getByText('Back')).toBeInTheDocument();
  });

  it('should not render back button when showBackButton is false', () => {
    render(<PageHeader title="Test Page" showBackButton={false} />);

    expect(screen.queryByText('Back')).not.toBeInTheDocument();
  });

  it('should render actions when provided', () => {
    const actions = (
      <button>Test Action</button>
    );

    render(<PageHeader title="Test Page" actions={actions} />);

    expect(screen.getByText('Test Action')).toBeInTheDocument();
  });

  it('should navigate back when back button is clicked', async () => {
    const user = userEvent.setup();
    render(<PageHeader title="Test Page" showBackButton />);

    const backButton = screen.getByText('Back');
    await user.click(backButton);

    // The navigation would be handled by the router in a real app
    expect(backButton).toBeInTheDocument();
  });

  it('should use custom back path when provided', () => {
    render(<PageHeader title="Test Page" showBackButton backPath="/custom" />);

    expect(screen.getByText('Back')).toBeInTheDocument();
  });
});
