/**
 * Tests for usePoliciesData hook
 */

import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React from 'react';
import { usePolicies, usePolicy, useSearchPolicies, usePolicyByNumber } from '../usePoliciesData';

// Mock the API
jest.mock('../../../../lib/api/policiesApi', () => ({
  policiesApi: {
    getPolicies: jest.fn(),
    getPolicy: jest.fn(),
    searchPolicies: jest.fn(),
    getPolicyByNumber: jest.fn(),
  },
}));

import { policiesApi } from '../../../../lib/api/policiesApi';

const mockPoliciesApi = policiesApi as jest.Mocked<typeof policiesApi>;

// Test wrapper
const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

describe('usePoliciesData', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('usePolicies', () => {
    it('should fetch all policies', async () => {
      const mockPolicies = [
        {
          id: '1',
          number: 'POL-001',
          holder: 'John Doe',
          type: 'Auto',
          status: 'Active',
          premium: '100.00',
          finalAmount: '100.00',
          startDate: '2023-01-01',
          endDate: '2024-01-01',
        },
      ];

      mockPoliciesApi.getAllPolicies.mockResolvedValue(mockPolicies);

      const { result } = renderHook(() => usePolicies(), {
        wrapper: createWrapper(),
      });

      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      expect(result.current.data).toEqual(mockPolicies);
      expect(mockPoliciesApi.getAllPolicies).toHaveBeenCalled();
    });

    it('should handle error when fetching policies', async () => {
      const error = new Error('Failed to fetch policies');
      mockPoliciesApi.getAllPolicies.mockRejectedValue(error);

      const { result } = renderHook(() => usePolicies(), {
        wrapper: createWrapper(),
      });

      await waitFor(() => {
        expect(result.current.isError).toBe(true);
      });

      expect(result.current.error).toEqual(error);
    });
  });

  describe('usePolicy', () => {
    it('should fetch a specific policy by ID', async () => {
      const policyId = '1';
      const mockPolicy = {
        id: '1',
        number: 'POL-001',
        holder: 'John Doe',
        type: 'Auto',
        status: 'Active',
        premium: '100.00',
        finalAmount: '100.00',
        startDate: '2023-01-01',
        endDate: '2024-01-01',
      };

      mockPoliciesApi.getPolicyById.mockResolvedValue(mockPolicy);

      const { result } = renderHook(() => usePolicy(policyId), {
        wrapper: createWrapper(),
      });

      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      expect(result.current.data).toEqual(mockPolicy);
      expect(mockPoliciesApi.getPolicyById).toHaveBeenCalledWith(policyId.toString());
    });

    it('should not fetch when ID is not provided', () => {
      const { result } = renderHook(() => usePolicy(''), {
        wrapper: createWrapper(),
      });

      expect(result.current.isLoading).toBe(false);
      expect(mockPoliciesApi.getPolicyById).not.toHaveBeenCalled();
    });
  });

  describe('useSearchPolicies', () => {
    it('should search policies by query', async () => {
      const query = 'John';
      const mockPolicies = [
        {
          id: '1',
          number: 'POL-001',
          holder: 'John Doe',
          type: 'Auto',
          status: 'Active',
          premium: '100.00',
          finalAmount: '100.00',
          startDate: '2023-01-01',
          endDate: '2024-01-01',
        },
      ];

      mockPoliciesApi.searchPolicies.mockResolvedValue(mockPolicies);

      const { result } = renderHook(() => useSearchPolicies(query), {
        wrapper: createWrapper(),
      });

      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      expect(result.current.data).toEqual(mockPolicies);
      expect(mockPoliciesApi.searchPolicies).toHaveBeenCalledWith(query);
    });

    it('should not search when query is too short', () => {
      const { result } = renderHook(() => useSearchPolicies('a'), {
        wrapper: createWrapper(),
      });

      expect(result.current.isLoading).toBe(false);
      expect(mockPoliciesApi.searchPolicies).not.toHaveBeenCalled();
    });
  });

  describe('usePolicyByNumber', () => {
    it('should fetch policy by number', async () => {
      const policyNumber = 'POL-001';
      const mockPolicy = {
        id: '1',
        number: 'POL-001',
        holder: 'John Doe',
        type: 'Auto',
        status: 'Active',
        premium: '100.00',
        finalAmount: '100.00',
        startDate: '2023-01-01',
        endDate: '2024-01-01',
      };

      mockPoliciesApi.getPolicyByNumber.mockResolvedValue(mockPolicy);

      const { result } = renderHook(() => usePolicyByNumber(policyNumber), {
        wrapper: createWrapper(),
      });

      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      expect(result.current.data).toEqual(mockPolicy);
      expect(mockPoliciesApi.getPolicyByNumber).toHaveBeenCalledWith(policyNumber);
    });

    it('should not fetch when policy number is too short', () => {
      const { result } = renderHook(() => usePolicyByNumber('a'), {
        wrapper: createWrapper(),
      });

      expect(result.current.isLoading).toBe(false);
      expect(mockPoliciesApi.getPolicyByNumber).not.toHaveBeenCalled();
    });
  });
});
