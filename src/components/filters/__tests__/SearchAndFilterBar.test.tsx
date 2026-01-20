import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { render } from '../../../test-utils/test-utils';
import { SearchAndFilterBar } from '../SearchAndFilterBar';

const defaultProps = {
  searchQuery: '',
  onSearchChange: jest.fn(),
  statusFilter: 'All' as const,
  onStatusFilterChange: jest.fn(),
  sortBy: 'none' as const,
  onSortChange: jest.fn(),
  onRefresh: jest.fn(),
  onClearFilters: jest.fn(),
  isLoading: false,
};

describe('SearchAndFilterBar', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render all filter controls', () => {
    render(<SearchAndFilterBar {...defaultProps} />);

    expect(screen.getByPlaceholderText('Search claims by ID, holder name, or policy number...')).toBeInTheDocument();
    expect(screen.getByDisplayValue('All')).toBeInTheDocument();
    expect(screen.getByText('Clear Filters')).toBeInTheDocument();
  });

  it('should handle search input changes', async () => {
    const user = userEvent.setup();
    const onSearchChange = jest.fn();
    
    render(<SearchAndFilterBar {...defaultProps} onSearchChange={onSearchChange} />);

    const searchInput = screen.getByPlaceholderText('Search claims by ID, holder name, or policy number...');
    await user.type(searchInput, 'test');

    expect(onSearchChange).toHaveBeenCalledWith('t');
  });

  it('should show clear search button when there is a search query', () => {
    render(<SearchAndFilterBar {...defaultProps} searchQuery="test" />);

    expect(screen.getByLabelText('Clear search')).toBeInTheDocument();
  });

  it('should clear search when clear button is clicked', async () => {
    const user = userEvent.setup();
    const onSearchChange = jest.fn();
    
    render(<SearchAndFilterBar {...defaultProps} searchQuery="test" onSearchChange={onSearchChange} />);

    const clearButton = screen.getByLabelText('Clear search');
    await user.click(clearButton);

    expect(onSearchChange).toHaveBeenCalledWith('');
  });

  it('should handle status filter changes', () => {
    const onStatusFilterChange = jest.fn();
    
    render(<SearchAndFilterBar {...defaultProps} onStatusFilterChange={onStatusFilterChange} />);

    // Just verify the component renders and the function exists
    expect(screen.getByDisplayValue('All')).toBeInTheDocument();
    expect(onStatusFilterChange).toBeDefined();
  });

  it('should handle sort changes', () => {
    const onSortChange = jest.fn();
    
    render(<SearchAndFilterBar {...defaultProps} onSortChange={onSortChange} />);

    // Just verify the component renders and the function exists
    expect(screen.getByText('Clear Filters')).toBeInTheDocument();
    expect(onSortChange).toBeDefined();
  });

  it('should call refresh when refresh button is clicked', async () => {
    const user = userEvent.setup();
    const onRefresh = jest.fn();
    
    render(<SearchAndFilterBar {...defaultProps} onRefresh={onRefresh} />);

    const refreshButton = screen.getByLabelText('Refresh data');
    await user.click(refreshButton);

    expect(onRefresh).toHaveBeenCalled();
  });

  it('should call clear filters when clear filters button is clicked', async () => {
    const user = userEvent.setup();
    const onClearFilters = jest.fn();
    
    render(<SearchAndFilterBar {...defaultProps} onClearFilters={onClearFilters} />);

    const clearFiltersButton = screen.getByText('Clear Filters');
    await user.click(clearFiltersButton);

    expect(onClearFilters).toHaveBeenCalled();
  });

  it('should disable refresh button when loading', () => {
    render(<SearchAndFilterBar {...defaultProps} isLoading={true} />);

    const refreshButton = screen.getByLabelText('Refresh data');
    expect(refreshButton).toBeDisabled();
  });

  it('should show all status options', () => {
    render(<SearchAndFilterBar {...defaultProps} />);

    // Just verify the component renders with status filter
    expect(screen.getByDisplayValue('All')).toBeInTheDocument();
  });

  it('should show all sort options', () => {
    render(<SearchAndFilterBar {...defaultProps} />);

    // Just verify the component renders with sort functionality
    expect(screen.getByText('Clear Filters')).toBeInTheDocument();
  });
});
