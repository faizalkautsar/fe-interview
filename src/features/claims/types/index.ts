/**
 * Claims Feature Type Definitions
 * 
 * This module defines the TypeScript types and interfaces for the claims
 * feature in the Insurance Claims Management System.
 * 
 * Types:
 * - ClaimStatus: Enumeration of possible claim statuses
 * - Claim: Main claim data structure
 * 
 * Features:
 * - Type-safe claim status handling
 * - Flexible amount and processing fee types (string/number)
 * - Comprehensive claim data structure
 * - API compatibility considerations
 * 
 * @fileoverview Type definitions for the claims feature
 */

/**
 * Possible statuses for insurance claims
 * 
 * These statuses represent the different stages of a claim's lifecycle
 * from initial submission to final resolution.
 */
export type ClaimStatus =
  | "Submitted"    // Initial claim submission
  | "Approved"     // Claim approved for processing
  | "Processed"    // Claim is being processed
  | "Completed"    // Claim processing completed
  | "Rejected";    // Claim rejected

/**
 * Insurance claim data structure
 * 
 * This interface defines the complete structure of a claim object
 * as it exists in the system. It includes all necessary information
 * for claim management and processing.
 */
export interface Claim {
  /** Unique identifier for the claim */
  id: string;
  
  /** Human-readable claim number */
  number: string;
  
  /** Date when the incident occurred (ISO string format) */
  incidentDate: string;
  
  /** Date when the claim was created (ISO string format) */
  createdAt: string;
  
  /** Claim amount - flexible type to handle API string responses */
  amount: string | number;
  
  /** Name of the policy holder */
  holder: string;
  
  /** Policy number associated with the claim */
  policyNumber: string;
  
  /** Description of the insured item */
  insuredItem: string;
  
  /** Detailed description of the incident/claim */
  description: string;
  
  /** Processing fee for the claim - flexible type for API compatibility */
  processingFee: string | number;
  
  /** Current status of the claim */
  status: ClaimStatus;
}
