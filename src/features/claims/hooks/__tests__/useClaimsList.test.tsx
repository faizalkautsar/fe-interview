import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { render } from '../../../../test-utils/test-utils';
import { useClaimsList } from '../useClaimsList';
import { useClaims } from '../useClaimsData';
import { useSearchParams } from 'react-router-dom';
import type { MockClaimsQueryResult, SortOption, StatusFilter } from '../../../../test-utils/types';

// Mock the hooks
jest.mock('../useClaimsData');
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useSearchParams: jest.fn(),
}));

const mockUseClaims = useClaims as jest.MockedFunction<typeof useClaims>;
const mockUseSearchParams = useSearchParams as jest.MockedFunction<typeof useSearchParams>;

// Mock claims data
const mockClaims = [
  {
    id: '1',
    number: 'CLM001',
    holder: 'John Doe',
    policyNumber: 'POL001',
    insuredItem: 'Car',
    amount: '1000',
    description: 'Accident damage',
    incidentDate: '2024-01-15',
    createdAt: '2024-01-16T10:00:00Z',
    processingFee: '50',
    status: 'Submitted' as const,
  },
  {
    id: '2',
    number: 'CLM002',
    holder: 'Jane Smith',
    policyNumber: 'POL002',
    insuredItem: 'House',
    amount: '5000',
    description: 'Water damage',
    incidentDate: '2024-01-10',
    createdAt: '2024-01-11T10:00:00Z',
    processingFee: '100',
    status: 'Approved' as const,
  },
];

// Test component that uses the hook
const TestComponent = () => {
  const {
    claims,
    isLoading,
    isError,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    sortBy,
    setSortBy,
    showWelcomeModal,
    handleRowClick,
    handleClearFilters,
    handleWelcomeModalClose,
  } = useClaimsList();

  return (
    <div>
      <div data-testid="claims-count">{claims.length}</div>
      <div data-testid="loading">{isLoading ? 'Loading' : 'Not loading'}</div>
      <div data-testid="error">{isError ? 'Error' : 'No error'}</div>
      <div data-testid="search-query">{searchQuery}</div>
      <div data-testid="status-filter">{statusFilter}</div>
      <div data-testid="sort-by">{sortBy}</div>
      <div data-testid="welcome-modal">{showWelcomeModal ? 'Open' : 'Closed'}</div>
      
      <input
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search"
        data-testid="search-input"
      />
      
      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
        data-testid="status-select"
      >
        <option value="All">All</option>
        <option value="Submitted">Submitted</option>
        <option value="Approved">Approved</option>
      </select>
      
      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value as SortOption)}
        data-testid="sort-select"
      >
        <option value="none">No Sorting</option>
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
      </select>
      
      <button onClick={handleClearFilters} data-testid="clear-filters">Clear Filters</button>
      <button onClick={handleWelcomeModalClose} data-testid="close-modal">Close Modal</button>
      
      <div data-testid="claims-list">
        {claims.map(claim => (
          <div key={claim.id} onClick={() => handleRowClick(claim)} data-testid={`claim-${claim.id}`}>
            {claim.holder} - {claim.status}
          </div>
        ))}
      </div>
    </div>
  );
};

describe('useClaimsList', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseSearchParams.mockReturnValue([new URLSearchParams(), jest.fn()]);
  });

  it('should initialize with default values', () => {
    mockUseClaims.mockReturnValue({
      data: mockClaims,
      isLoading: false,
      isError: false,
      error: null,
      refetch: jest.fn(),
    } as MockClaimsQueryResult);

    render(<TestComponent />);

    expect(screen.getByTestId('claims-count')).toHaveTextContent('2');
    expect(screen.getByTestId('loading')).toHaveTextContent('Not loading');
    expect(screen.getByTestId('error')).toHaveTextContent('No error');
    expect(screen.getByTestId('search-query')).toHaveTextContent('');
    expect(screen.getByTestId('status-filter')).toHaveTextContent('All');
    expect(screen.getByTestId('sort-by')).toHaveTextContent('none');
    expect(screen.getByTestId('welcome-modal')).toHaveTextContent('Closed');
  });

  it('should show welcome modal when admin parameter is present', () => {
    const searchParams = new URLSearchParams('admin=true');
    mockUseSearchParams.mockReturnValue([searchParams, jest.fn()]);

    mockUseClaims.mockReturnValue({
      data: mockClaims,
      isLoading: false,
      isError: false,
      error: null,
      refetch: jest.fn(),
    } as MockClaimsQueryResult);

    render(<TestComponent />);

    expect(screen.getByTestId('welcome-modal')).toHaveTextContent('Open');
  });

  it('should filter claims by search query', async () => {
    const user = userEvent.setup();

    mockUseClaims.mockReturnValue({
      data: mockClaims,
      isLoading: false,
      isError: false,
      error: null,
      refetch: jest.fn(),
    } as MockClaimsQueryResult);

    render(<TestComponent />);

    const searchInput = screen.getByTestId('search-input');
    await user.type(searchInput, 'John');

    await waitFor(() => {
      expect(screen.getByTestId('claims-count')).toHaveTextContent('1');
    });

    expect(screen.getByTestId('claim-1')).toBeInTheDocument();
    expect(screen.queryByTestId('claim-2')).not.toBeInTheDocument();
  });

  it('should filter claims by status', async () => {
    const user = userEvent.setup();

    mockUseClaims.mockReturnValue({
      data: mockClaims,
      isLoading: false,
      isError: false,
      error: null,
      refetch: jest.fn(),
    } as MockClaimsQueryResult);

    render(<TestComponent />);

    const statusSelect = screen.getByTestId('status-select');
    await user.selectOptions(statusSelect, 'Submitted');

    await waitFor(() => {
      expect(screen.getByTestId('claims-count')).toHaveTextContent('1');
    });

    expect(screen.getByTestId('claim-1')).toBeInTheDocument();
    expect(screen.queryByTestId('claim-2')).not.toBeInTheDocument();
  });

  it('should sort claims by newest', async () => {
    const user = userEvent.setup();

    mockUseClaims.mockReturnValue({
      data: mockClaims,
      isLoading: false,
      isError: false,
      error: null,
      refetch: jest.fn(),
    } as MockClaimsQueryResult);

    render(<TestComponent />);

    const sortSelect = screen.getByTestId('sort-select');
    await user.selectOptions(sortSelect, 'newest');

    await waitFor(() => {
      expect(screen.getByTestId('sort-by')).toHaveTextContent('newest');
    });

    // Claims should be sorted by newest (CLM001 should come first)
    const claimsList = screen.getByTestId('claims-list');
    const claimElements = claimsList.children;
    expect(claimElements[0]).toHaveAttribute('data-testid', 'claim-1');
  });

  it('should sort claims by oldest', async () => {
    const user = userEvent.setup();

    mockUseClaims.mockReturnValue({
      data: mockClaims,
      isLoading: false,
      isError: false,
      error: null,
      refetch: jest.fn(),
    } as MockClaimsQueryResult);

    render(<TestComponent />);

    const sortSelect = screen.getByTestId('sort-select');
    await user.selectOptions(sortSelect, 'oldest');

    await waitFor(() => {
      expect(screen.getByTestId('sort-by')).toHaveTextContent('oldest');
    });

    // Claims should be sorted by oldest (CLM002 should come first)
    const claimsList = screen.getByTestId('claims-list');
    const claimElements = claimsList.children;
    expect(claimElements[0]).toHaveAttribute('data-testid', 'claim-2');
  });

  it('should clear all filters', async () => {
    const user = userEvent.setup();

    mockUseClaims.mockReturnValue({
      data: mockClaims,
      isLoading: false,
      isError: false,
      error: null,
      refetch: jest.fn(),
    } as MockClaimsQueryResult);

    render(<TestComponent />);

    // Set some filters
    const searchInput = screen.getByTestId('search-input');
    const statusSelect = screen.getByTestId('status-select');
    
    await user.type(searchInput, 'John');
    await user.selectOptions(statusSelect, 'Submitted');

    // Clear filters
    const clearButton = screen.getByTestId('clear-filters');
    await user.click(clearButton);

    await waitFor(() => {
      expect(screen.getByTestId('search-query')).toHaveTextContent('');
      expect(screen.getByTestId('status-filter')).toHaveTextContent('All');
      expect(screen.getByTestId('sort-by')).toHaveTextContent('none');
    });
  });

  it('should handle row click', async () => {
    const user = userEvent.setup();
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation();

    mockUseClaims.mockReturnValue({
      data: mockClaims,
      isLoading: false,
      isError: false,
      error: null,
      refetch: jest.fn(),
    } as MockClaimsQueryResult);

    render(<TestComponent />);

    const claimElement = screen.getByTestId('claim-1');
    await user.click(claimElement);

    expect(consoleSpy).toHaveBeenCalledWith('Clicked claim:', mockClaims[0]);
    
    consoleSpy.mockRestore();
  });

  it('should close welcome modal', async () => {
    const user = userEvent.setup();
    const mockSetSearchParams = jest.fn();
    const searchParams = new URLSearchParams('admin=true');
    mockUseSearchParams.mockReturnValue([searchParams, mockSetSearchParams]);

    mockUseClaims.mockReturnValue({
      data: mockClaims,
      isLoading: false,
      isError: false,
      error: null,
      refetch: jest.fn(),
    } as MockClaimsQueryResult);

    render(<TestComponent />);

    expect(screen.getByTestId('welcome-modal')).toHaveTextContent('Open');

    const closeButton = screen.getByTestId('close-modal');
    await user.click(closeButton);

    await waitFor(() => {
      expect(screen.getByTestId('welcome-modal')).toHaveTextContent('Closed');
    });
  });

  it('should handle loading state', () => {
    mockUseClaims.mockReturnValue({
      data: [],
      isLoading: true,
      isError: false,
      error: null,
      refetch: jest.fn(),
    } as MockClaimsQueryResult);

    render(<TestComponent />);

    expect(screen.getByTestId('loading')).toHaveTextContent('Loading');
  });

  it('should handle error state', () => {
    mockUseClaims.mockReturnValue({
      data: [],
      isLoading: false,
      isError: true,
      error: new Error('Failed to fetch claims'),
      refetch: jest.fn(),
    } as MockClaimsQueryResult);

    render(<TestComponent />);

    expect(screen.getByTestId('error')).toHaveTextContent('Error');
  });
});
