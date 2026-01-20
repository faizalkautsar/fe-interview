/**
 * React Query Keys Factory
 * 
 * This module provides a factory function for creating consistent and type-safe
 * query keys for React Query. It helps organize cache keys hierarchically and
 * reduces duplication across the application.
 * 
 * Features:
 * - Hierarchical query key structure
 * - Type-safe query key generation
 * - Consistent naming patterns
 * - Easy cache invalidation
 * 
 * @fileoverview Query key factory and constants for React Query
 */

/**
 * Generic query keys factory for creating consistent cache keys
 * 
 * This factory creates a standardized structure for React Query cache keys
 * that follows a hierarchical pattern for better organization and invalidation.
 * 
 * @param entityName - The name of the entity (e.g., "claims", "policies")
 * @returns Object with query key generators
 * 
 * @example
 * ```typescript
 * const claimKeys = createQueryKeys("claims");
 * 
 * // Usage:
 * claimKeys.all           // ["claims"]
 * claimKeys.lists()        // ["claims", "list"]
 * claimKeys.list({status: "active"}) // ["claims", "list", {filters: {status: "active"}}]
 * claimKeys.details()      // ["claims", "detail"]
 * claimKeys.detail("123")  // ["claims", "detail", "123"]
 * claimKeys.search("john") // ["claims", "search", "john"]
 * ```
 */
export const createQueryKeys = <T extends string>(entityName: T) => ({
  /** Base key for all queries related to this entity */
  all: [entityName] as const,
  
  /** Key for list queries without filters */
  lists: () => [...[entityName], "list"] as const,
  
  /** Key for list queries with specific filters */
  list: (filters: Record<string, unknown>) => [...[entityName], "list", { filters }] as const,
  
  /** Base key for detail queries */
  details: () => [...[entityName], "detail"] as const,
  
  /** Key for specific entity detail queries */
  detail: (id: string) => [...[entityName], "detail", id] as const,
  
  /** Key for search queries */
  search: (query: string) => [...[entityName], "search", query] as const,
}) as const;

/**
 * Query keys for claims-related operations
 * 
 * Provides consistent cache keys for all claims API operations including
 * listing, filtering, searching, and individual claim details.
 */
export const CLAIMS_QUERY_KEYS = createQueryKeys("claims");

/**
 * Query keys for policies-related operations
 * 
 * Provides consistent cache keys for all policies API operations including
 * listing, searching, and individual policy details.
 */
export const POLICIES_QUERY_KEYS = createQueryKeys("policies");
