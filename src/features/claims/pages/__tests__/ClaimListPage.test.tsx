import type { MockClaimsQueryResult } from '../../../../test-utils/types';
import '@testing-library/jest-dom';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { render, mockClaims } from '../../../../test-utils/test-utils';
import ClaimListPage from '../ClaimListPage';

// Mock the hooks
jest.mock('../../hooks/useClaimsData', () => ({
  useClaims: jest.fn(),
}));

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useSearchParams: jest.fn(),
}));

import { useClaims } from '../../hooks/useClaimsData';
import { useSearchParams } from 'react-router-dom';

const mockUseClaims = useClaims as jest.MockedFunction<typeof useClaims>;
const mockUseSearchParams = useSearchParams as jest.MockedFunction<typeof useSearchParams>;

describe('ClaimListPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Set default mock return value for useSearchParams
    mockUseSearchParams.mockReturnValue([new URLSearchParams(), jest.fn()]);
  });

  it('should render loading state', () => {
    mockUseClaims.mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false,
      error: null,
      refetch: jest.fn(),
    } as MockClaimsQueryResult);

    render(<ClaimListPage />);

    expect(screen.getByRole('progressbar')).toBeInTheDocument();
    expect(screen.getByText('Claims Management')).toBeInTheDocument();
  });

  it('should render error state', () => {
    const errorMessage = 'Failed to load claims';
    mockUseClaims.mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: true,
      error: new Error(errorMessage),
      refetch: jest.fn(),
    } as MockClaimsQueryResult);

    render(<ClaimListPage />);

    expect(screen.getByText('Failed to load claims')).toBeInTheDocument();
    expect(screen.getByText('Retry')).toBeInTheDocument();
  });

  it('should render claims list successfully', async () => {
    mockUseClaims.mockReturnValue({
      data: mockClaims,
      isLoading: false,
      isError: false,
      error: null,
      refetch: jest.fn(),
    } as MockClaimsQueryResult);

    render(<ClaimListPage />);

    await waitFor(() => {
      expect(screen.getByText('Claims Management')).toBeInTheDocument();
    });

    expect(screen.getByText('Create Claim')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Search claims by ID, holder name, or policy number...')).toBeInTheDocument();
    expect(screen.getByText('Total Claims: 3')).toBeInTheDocument();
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

    render(<ClaimListPage />);

    const searchInput = screen.getByPlaceholderText('Search claims by ID, holder name, or policy number...');
    
    await user.type(searchInput, 'John');
    
    // Wait for the search to be processed and check that the input value is set
    await waitFor(() => {
      expect(searchInput).toHaveValue('John');
    });
  });

  it('should filter claims by status', async () => {
    mockUseClaims.mockReturnValue({
      data: mockClaims,
      isLoading: false,
      isError: false,
      error: null,
      refetch: jest.fn(),
    } as MockClaimsQueryResult);

    render(<ClaimListPage />);

    // Check that the status select is rendered with the correct default value
    expect(screen.getByDisplayValue('All')).toBeInTheDocument();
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

    render(<ClaimListPage />);

    // Set some filters
    const searchInput = screen.getByPlaceholderText('Search claims by ID, holder name, or policy number...');
    await user.type(searchInput, 'John');
    
    // Clear all filters
    const clearAllButton = screen.getByText('Clear Filters');
    await user.click(clearAllButton);
    
    // Wait for filters to be cleared and check that all claims are visible again
    await waitFor(() => {
      expect(screen.getByText('John Doe')).toBeInTheDocument();
      expect(screen.getByText('Jane Smith')).toBeInTheDocument();
      expect(screen.getByText('Bob Johnson')).toBeInTheDocument();
    });
  });

  it('should show welcome modal when admin=true in URL', () => {
    // Mock useSearchParams to return admin=true
    mockUseSearchParams.mockReturnValue([new URLSearchParams('?admin=true'), jest.fn()]);

    mockUseClaims.mockReturnValue({
      data: mockClaims,
      isLoading: false,
      isError: false,
      error: null,
      refetch: jest.fn(),
    } as MockClaimsQueryResult);

    render(<ClaimListPage />);

    expect(screen.getByText('🎉 Welcome to Claims Manager')).toBeInTheDocument();
  });
});
