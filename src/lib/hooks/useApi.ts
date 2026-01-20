/**
 * Generic React Query Hooks for API Operations
 * 
 * This module provides reusable React Query hooks for all HTTP operations
 * in the Insurance Claims Management System. These hooks abstract away
 * the complexity of React Query configuration and provide consistent
 * patterns for data fetching, caching, and error handling.
 * 
 * Features:
 * - Type-safe generic hooks for all HTTP methods
 * - Automatic query invalidation on mutations
 * - Optimistic updates for better UX
 * - Consistent error handling patterns
 * - Built-in caching and background refetching
 * 
 * @fileoverview Generic API hooks using React Query
 */

import { useQuery, useMutation, useQueryClient, type UseQueryOptions, type UseMutationOptions } from "@tanstack/react-query";
import { apiClient } from "../axios";

/**
 * Generic GET hook for fetching data
 * 
 * @param queryKey - Unique identifier for the query cache
 * @param url - API endpoint URL
 * @param options - Additional React Query options
 * @returns React Query result object
 */
export function useApiGet<T = unknown>(
  queryKey: (string | number)[],
  url: string,
  options?: Omit<UseQueryOptions<T, Error, T, (string | number)[]>, "queryKey" | "queryFn">
) {
  return useQuery({
    queryKey,
    queryFn: () => apiClient.get<T>(url),
    ...options,
  });
}

/**
 * Generic POST hook for creating resources
 * 
 * Features:
 * - Automatic query invalidation on success
 * - Type-safe data handling
 * - Customizable success/error callbacks
 * 
 * @param options - React Query mutation options
 * @returns React Query mutation object
 */
export function useApiPost<TData = unknown, TVariables = unknown>(
  options?: UseMutationOptions<TData, Error, { url: string; data: TVariables }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ url, data }: { url: string; data: TVariables }) =>
      apiClient.post<TData>(url, data),
    onSuccess: (data, variables, onMutateResult, context) => {
      // Invalidate all queries to refresh data
      queryClient.invalidateQueries();
      options?.onSuccess?.(data, variables, onMutateResult, context);
    },
    ...options,
  });
}

/**
 * Generic PUT hook for updating resources
 * 
 * Features:
 * - Complete resource replacement
 * - Automatic cache invalidation
 * - Type-safe updates
 * 
 * @param options - React Query mutation options
 * @returns React Query mutation object
 */
export function useApiPut<TData = unknown, TVariables = unknown>(
  options?: UseMutationOptions<TData, Error, { url: string; data: TVariables }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ url, data }: { url: string; data: TVariables }) =>
      apiClient.put<TData>(url, data),
    onSuccess: (data, variables, onMutateResult, context) => {
      queryClient.invalidateQueries();
      options?.onSuccess?.(data, variables, onMutateResult, context);
    },
    ...options,
  });
}

/**
 * Generic PATCH hook for partial updates
 * 
 * Features:
 * - Partial resource updates
 * - Efficient for small changes
 * - Automatic cache invalidation
 * 
 * @param options - React Query mutation options
 * @returns React Query mutation object
 */
export function useApiPatch<TData = unknown, TVariables = unknown>(
  options?: UseMutationOptions<TData, Error, { url: string; data: TVariables }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ url, data }: { url: string; data: TVariables }) =>
      apiClient.patch<TData>(url, data),
    onSuccess: (data, variables, onMutateResult, context) => {
      queryClient.invalidateQueries();
      options?.onSuccess?.(data, variables, onMutateResult, context);
    },
    ...options,
  });
}

/**
 * Generic DELETE hook for removing resources
 * 
 * Features:
 * - Resource deletion
 * - Automatic cache cleanup
 * - Type-safe operations
 * 
 * @param options - React Query mutation options
 * @returns React Query mutation object
 */
export function useApiDelete<TData = unknown>(
  options?: UseMutationOptions<TData, Error, string>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (url: string) => apiClient.delete<TData>(url),
    onSuccess: (data, variables, onMutateResult, context) => {
      queryClient.invalidateQueries();
      options?.onSuccess?.(data, variables, onMutateResult, context);
    },
    ...options,
  });
}

/**
 * Optimistic update hook for immediate UI feedback
 * 
 * This hook provides optimistic updates for better user experience by
 * immediately updating the UI before the server responds, then rolling
 * back if the operation fails.
 * 
 * Features:
 * - Immediate UI updates
 * - Automatic rollback on errors
 * - Background refetching for consistency
 * - Type-safe optimistic updates
 * 
 * @param queryKey - Query key to update optimistically
 * @param updateFn - Function to transform old data with new variables
 * @param mutationOptions - Additional mutation options
 * @returns React Query mutation with optimistic updates
 */
export function useOptimisticUpdate<TData = unknown, TVariables = unknown>(
  queryKey: (string | number)[],
  updateFn: (oldData: TData | undefined, variables: TVariables) => TData,
  mutationOptions?: UseMutationOptions<TData, Error, { url: string; data: TVariables }, { previousData: TData | undefined }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ url, data }: { url: string; data: TVariables }) =>
      apiClient.put<TData>(url, data),
    onMutate: async ({ data }) => {
      // Cancel any outgoing refetches to avoid race conditions
      await queryClient.cancelQueries({ queryKey });
      
      // Snapshot the previous value for rollback
      const previousData = queryClient.getQueryData<TData>(queryKey);
      
      // Optimistically update the cache
      queryClient.setQueryData<TData>(queryKey, (old) => updateFn(old, data));
      
      return { previousData };
    },
    onError: (_err, _variables, context) => {
      // Rollback to previous state on error
      if (context?.previousData) {
        queryClient.setQueryData(queryKey, context.previousData);
      }
    },
    onSettled: () => {
      // Always refetch after error or success to ensure consistency
      queryClient.invalidateQueries({ queryKey });
    },
    ...mutationOptions,
  });
}
