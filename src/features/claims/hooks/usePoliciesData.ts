import { useApiGet } from "../../../lib/hooks/useApi";
import type { Policy } from "../../../lib/api/policiesApi";
import { POLICIES_QUERY_KEYS } from "../../../lib/utils/queryKeys";

// Get all policies
export const usePolicies = () => {
  return useApiGet<Policy[]>([...POLICIES_QUERY_KEYS.lists()], "/policies");
};

// Get policy by ID
export const usePolicy = (id: string) => {
  return useApiGet<Policy>(
    [...POLICIES_QUERY_KEYS.detail(id)],
    `/policies/${id}`,
    {
      enabled: !!id,
    }
  );
};

// Search policies
export const useSearchPolicies = (query: string) => {
  return useApiGet<Policy[]>(
    [...POLICIES_QUERY_KEYS.search(query)],
    `/policies?q=${encodeURIComponent(query)}`,
    {
      enabled: !!query && query.length >= 2, // Only search if query is at least 2 characters
      staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    }
  );
};

// Get policy by number (for auto-fill functionality)
export const usePolicyByNumber = (policyNumber: string) => {
  const query = useApiGet<Policy[]>(
    [...POLICIES_QUERY_KEYS.all, "byNumber", policyNumber],
    `/policies?q=${encodeURIComponent(policyNumber)}`,
    {
      enabled: !!policyNumber && policyNumber.length >= 2,
      staleTime: 10 * 60 * 1000, // Cache for 10 minutes
    }
  );
  
  return {
    ...query,
    data: query.data?.find(policy => policy.number === policyNumber) || null,
  };
};
