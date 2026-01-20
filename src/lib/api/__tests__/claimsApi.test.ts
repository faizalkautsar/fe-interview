/**
 * Tests for Claims API Service
 */

import { claimsApi } from '../claimsApi';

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

describe('Claims API', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getClaims', () => {
    it('should fetch all claims', async () => {
      const mockClaims = [
        {
          id: 1,
          number: 'CL-001',
          status: 'Submitted',
          amount: '100.00',
          holder: 'John Doe',
          policyNumber: 'POL-001',
          insuredItem: 'Car',
          description: 'Test claim',
          incidentDate: '2023-01-01',
          processingFee: '10.00',
          createdAt: '2023-01-01',
        },
      ];

      mockApiClient.get.mockResolvedValue(mockClaims);

      const result = await claimsApi.getAllClaims();

      expect(mockApiClient.get).toHaveBeenCalledWith('/claims');
      expect(result).toEqual(mockClaims);
    });
  });

  describe('getClaim', () => {
    it('should fetch a specific claim by ID', async () => {
      const mockClaim = {
        id: 1,
        number: 'CL-001',
        status: 'Submitted',
        amount: '100.00',
        holder: 'John Doe',
        policyNumber: 'POL-001',
        insuredItem: 'Car',
        description: 'Test claim',
        incidentDate: '2023-01-01',
        processingFee: '10.00',
        createdAt: '2023-01-01',
      };

      mockApiClient.get.mockResolvedValue(mockClaim);

      const result = await claimsApi.getClaimById('1');

      expect(mockApiClient.get).toHaveBeenCalledWith('/claims/1');
      expect(result).toEqual(mockClaim);
    });
  });

  describe('createClaim', () => {
    it('should create a new claim', async () => {
      const newClaim = {
        policyNumber: 'POL-001',
        holder: 'John Doe',
        insuredItem: 'Car',
        amount: 100,
        description: 'Test claim',
        incidentDate: '2023-01-01',
        processingFee: 10,
      };

      const mockResponse = {
        id: 1,
        number: 'CL-001',
        ...newClaim,
      };

      mockApiClient.post.mockResolvedValue(mockResponse);

      const result = await claimsApi.createClaim(newClaim);

      expect(mockApiClient.post).toHaveBeenCalledWith('/claims', newClaim);
      expect(result).toEqual(mockResponse);
    });
  });

  describe('updateClaim', () => {
    it('should update an existing claim', async () => {
      const claimId = 1;
      const updateData = {
        status: 'Approved' as const,
        amount: 150,
      };

      const mockResponse = {
        id: 1,
        number: 'CL-001',
        status: 'Approved',
        amount: 150,
      };

      mockApiClient.put.mockResolvedValue(mockResponse);

      const result = await claimsApi.updateClaim(claimId.toString(), updateData);

      expect(mockApiClient.put).toHaveBeenCalledWith(`/claims/${claimId}`, updateData);
      expect(result).toEqual(mockResponse);
    });
  });

  describe('deleteClaim', () => {
    it('should delete a claim', async () => {
      const claimId = 1;
      const mockResponse = { success: true };

      mockApiClient.delete.mockResolvedValue(mockResponse);

      const result = await claimsApi.deleteClaim(claimId.toString());

      expect(mockApiClient.delete).toHaveBeenCalledWith(`/claims/${claimId}`);
      expect(result).toEqual(mockResponse);
    });
  });
});
