import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useClaims, useCreateClaim } from '../useClaimsData';
import { mockClaims } from '../../../../test-utils/test-utils';

// Mock the API client
jest.mock('../../../../lib/axios', () => ({
  apiClient: {
    get: jest.fn(),
    post: jest.fn(),
  },
}));

import { apiClient } from '../../../../lib/axios';

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
      mutations: {
        retry: false,
      },
    },
  });

  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
};

describe('useClaimsData hooks', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('useClaims', () => {
    it('should fetch claims successfully', async () => {
      (apiClient.get as jest.Mock).mockResolvedValue(mockClaims);

      const { result } = renderHook(() => useClaims(), {
        wrapper: createWrapper(),
      });

      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      expect(result.current.data).toEqual(mockClaims);
      expect(apiClient.get).toHaveBeenCalledWith('/claims');
    });

    it('should handle fetch error', async () => {
      const errorMessage = 'Failed to fetch claims';
      (apiClient.get as jest.Mock).mockRejectedValue(new Error(errorMessage));

      const { result } = renderHook(() => useClaims(), {
        wrapper: createWrapper(),
      });

      await waitFor(() => {
        expect(result.current.isError).toBe(true);
      });

      expect(result.current.error).toBeInstanceOf(Error);
      expect(result.current.error?.message).toBe(errorMessage);
    });

    it('should show loading state initially', () => {
      (apiClient.get as jest.Mock).mockImplementation(
        () => new Promise(() => {}) // Never resolves
      );

      const { result } = renderHook(() => useClaims(), {
        wrapper: createWrapper(),
      });

      expect(result.current.isLoading).toBe(true);
      expect(result.current.data).toBeUndefined();
    });
  });

  describe('useCreateClaim', () => {
    it('should create claim successfully', async () => {
      const newClaim = {
        policyNumber: 'POL004',
        holder: 'Test User',
        insuredItem: 'Phone',
        amount: 500,
        description: 'Lost phone',
        incidentDate: '2024-01-20T00:00:00.000Z',
        processingFee: 25,
      };

      const createdClaim = {
        id: '4',
        number: 'CLM004',
        createdAt: '2024-01-21T10:00:00.000Z',
        status: 'Submitted',
        ...newClaim,
      };

      (apiClient.post as jest.Mock).mockResolvedValue(createdClaim);

      const { result } = renderHook(() => useCreateClaim(), {
        wrapper: createWrapper(),
      });

      await waitFor(() => {
        result.current.mutate({ url: '/claims', data: newClaim });
      });

      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      expect(result.current.data).toEqual(createdClaim);
      expect(apiClient.post).toHaveBeenCalledWith('/claims', newClaim);
    });

    it('should handle create claim error', async () => {
      const newClaim = {
        policyNumber: 'POL004',
        holder: 'Test User',
        insuredItem: 'Phone',
        amount: 500,
        description: 'Lost phone',
        incidentDate: '2024-01-20T00:00:00.000Z',
        processingFee: 25,
      };

      const errorMessage = 'Failed to create claim';
      (apiClient.post as jest.Mock).mockRejectedValue(new Error(errorMessage));

      const { result } = renderHook(() => useCreateClaim(), {
        wrapper: createWrapper(),
      });

      await waitFor(() => {
        result.current.mutate({ url: '/claims', data: newClaim });
      });

      await waitFor(() => {
        expect(result.current.isError).toBe(true);
      });

      expect(result.current.error).toBeInstanceOf(Error);
      expect(result.current.error?.message).toBe(errorMessage);
    });
  });
});
