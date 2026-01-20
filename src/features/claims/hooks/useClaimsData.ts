import { useApiGet, useApiPost, useApiPut, useApiDelete } from "../../../lib/hooks/useApi";
import { apiClient } from "../../../lib/axios";
import type { Claim } from "../types";
import { CLAIMS_QUERY_KEYS } from "../../../lib/utils/queryKeys";

// Get all claims
export const useClaims = () => {
  return useApiGet<Claim[]>([...CLAIMS_QUERY_KEYS.lists()], "/claims");
};

// Get claim by ID
export const useClaim = (id: string) => {
  return useApiGet<Claim>(
    [...CLAIMS_QUERY_KEYS.detail(id)],
    `/claims/${id}`,
    {
      enabled: !!id,
    }
  );
};

// Create claim mutation
export const useCreateClaim = () => {
  return useApiPost<Claim, Omit<Claim, "id" | "number" | "createdAt" | "status">>({
    mutationFn: ({ data }) => apiClient.post("/claims", data),
  });
};

// Update claim mutation
export const useUpdateClaim = () => {
  return useApiPut<Claim, { id: string; data: Partial<Claim> }>({
    mutationFn: ({ data }) => apiClient.put(`/claims/${data.id}`, data.data),
  });
};

// Delete claim mutation
export const useDeleteClaim = () => {
  return useApiDelete<void>({
    mutationFn: (id: string) => apiClient.delete(`/claims/${id}`),
  });
};

// Update claim status mutation
export const useUpdateClaimStatus = () => {
  return useApiPut<Claim, { id: string; status: Claim["status"] }>({
    mutationFn: ({ data }) => apiClient.patch(`/claims/${data.id}`, { status: data.status }),
  });
};

// Legacy hook for backward compatibility
export const useClaimsData = useClaims;
