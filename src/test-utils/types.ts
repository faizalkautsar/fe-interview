// Type definitions for test utilities

import type { Claim, ClaimStatus } from '../features/claims/types';
import type { Policy } from '../features/claims/types';

// Simplified mock types using any for test flexibility
export type MockClaimsQueryResult = any;
export type MockPoliciesQueryResult = any;
export type MockCreateClaimMutationResult = any;

// Form data type for create claim form
export interface CreateClaimFormData {
  policyNumber: string;
  holder: string;
  insuredItem: string;
  amount: number;
  description: string;
  incidentDate: Date | string;
  processingFee: number;
}

// Sort option type
export type SortOption =
  | "newest"
  | "oldest"
  | "amountHigh"
  | "amountLow"
  | "processingFeeHigh"
  | "processingFeeLow"
  | "totalAmountHigh"
  | "totalAmountLow"
  | "holderA"
  | "holderZ"
  | "status"
  | "none";

// Status filter type
export type StatusFilter = ClaimStatus | "All";
