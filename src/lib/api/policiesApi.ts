import { apiClient } from "../axios";

// Policy type
export interface Policy {
  id: string;
  number: string;
  holder: string;
  status: string;
  finalAmount: string;
}

// API endpoints
export const POLICIES_ENDPOINTS = {
  POLICIES: "/policies",
  POLICY_BY_ID: (id: string) => `/policies/${id}`,
  POLICY_SEARCH: (query: string) => `/policies?q=${encodeURIComponent(query)}`,
} as const;

// API functions
export const policiesApi = {
  // Get all policies
  getAllPolicies: (): Promise<Policy[]> => 
    apiClient.get<Policy[]>(POLICIES_ENDPOINTS.POLICIES),
  
  // Get policy by ID
  getPolicyById: (id: string): Promise<Policy> => 
    apiClient.get<Policy>(POLICIES_ENDPOINTS.POLICY_BY_ID(id)),
  
  // Search policies by query
  searchPolicies: (query: string): Promise<Policy[]> => 
    apiClient.get<Policy[]>(POLICIES_ENDPOINTS.POLICY_SEARCH(query)),
  
  // Get policy by number (for auto-fill functionality)
  getPolicyByNumber: (policyNumber: string): Promise<Policy | null> => 
    policiesApi.searchPolicies(policyNumber).then(policies => 
      policies.find(policy => policy.number === policyNumber) || null
    ),
};
