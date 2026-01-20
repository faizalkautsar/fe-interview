/**
 * Tests for Policies API Service
 */

import { policiesApi } from '../policiesApi';

// Mock the apiClient
jest.mock('../../axios', () => ({
  apiClient: {
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    patch: jest.fn(),
    delete: jest.fn(),
  },
}));

import { apiClient } from '../../axios';

const mockApiClient = apiClient as jest.Mocked<typeof apiClient>;

describe('Policies API', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getPolicies', () => {
    it('should fetch all policies', async () => {
      const mockPolicies = [
        {
          id: 1,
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

      mockApiClient.get.mockResolvedValue(mockPolicies);

      const result = await policiesApi.getAllPolicies();

      expect(mockApiClient.get).toHaveBeenCalledWith('/policies');
      expect(result).toEqual(mockPolicies);
    });
  });

  describe('getPolicy', () => {
    it('should fetch a specific policy by ID', async () => {
      const mockPolicy = {
        id: 1,
        number: 'POL-001',
        holder: 'John Doe',
        type: 'Auto',
        status: 'Active',
        premium: '100.00',
        startDate: '2023-01-01',
        endDate: '2024-01-01',
      };

      mockApiClient.get.mockResolvedValue(mockPolicy);

      const result = await policiesApi.getPolicyById('1');

      expect(mockApiClient.get).toHaveBeenCalledWith('/policies/1');
      expect(result).toEqual(mockPolicy);
    });
  });

  describe('getPolicyByNumber', () => {
    it('should fetch a policy by number', async () => {
      const policyNumber = 'POL-001';
      const mockPolicy = {
        id: 1,
        number: 'POL-001',
        holder: 'John Doe',
        type: 'Auto',
        status: 'Active',
        premium: '100.00',
        startDate: '2023-01-01',
        endDate: '2024-01-01',
      };

      mockApiClient.get.mockResolvedValue([mockPolicy]);

      const result = await policiesApi.getPolicyByNumber(policyNumber);

      expect(mockApiClient.get).toHaveBeenCalledWith(`/policies?q=${policyNumber}`);
      expect(result).toEqual(mockPolicy);
    });
  });

  describe('searchPolicies', () => {
    it('should search policies by query', async () => {
      const query = 'John';
      const mockPolicies = [
        {
          id: 1,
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

      mockApiClient.get.mockResolvedValue(mockPolicies);

      const result = await policiesApi.searchPolicies(query);

      expect(mockApiClient.get).toHaveBeenCalledWith(`/policies?q=${encodeURIComponent(query)}`);
      expect(result).toEqual(mockPolicies);
    });
  });
});
