import { apiClient } from "../axios";
import type { Claim } from "../../features/claims/types";

// API endpoints
export const CLAIMS_ENDPOINTS = {
  CLAIMS: "/claims",
  CLAIM_BY_ID: (id: string) => `/claims/${id}`,
} as const;

// API functions
export const claimsApi = {
  // Get all claims
  getAllClaims: (): Promise<Claim[]> => 
    apiClient.get<Claim[]>(CLAIMS_ENDPOINTS.CLAIMS),
  
  // Get claim by ID
  getClaimById: (id: string): Promise<Claim> => 
    apiClient.get<Claim>(CLAIMS_ENDPOINTS.CLAIM_BY_ID(id)),
  
  // Create new claim
  createClaim: (claimData: Omit<Claim, "id" | "number" | "createdAt" | "status">): Promise<Claim> => 
    apiClient.post<Claim>(CLAIMS_ENDPOINTS.CLAIMS, claimData),
  
  // Update claim
  updateClaim: (id: string, claimData: Partial<Claim>): Promise<Claim> => 
    apiClient.put<Claim>(CLAIMS_ENDPOINTS.CLAIM_BY_ID(id), claimData),
  
  // Delete claim
  deleteClaim: (id: string): Promise<void> => 
    apiClient.delete<void>(CLAIMS_ENDPOINTS.CLAIM_BY_ID(id)),
  
  // Update claim status
  updateClaimStatus: (id: string, status: Claim["status"]): Promise<Claim> => 
    apiClient.patch<Claim>(CLAIMS_ENDPOINTS.CLAIM_BY_ID(id), { status }),
};
