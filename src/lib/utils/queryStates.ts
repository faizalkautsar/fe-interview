import type { UseQueryResult, UseMutationResult } from "@tanstack/react-query";
import { ErrorHandler } from "./errorHandler";

// Query state utilities
export const getQueryState = <T, E = Error>(
  query: UseQueryResult<T, E>
) => {
  return {
    data: query.data,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error ? ErrorHandler.handle(query.error) : null,
    isSuccess: query.isSuccess,
    refetch: query.refetch,
  };
};

// Mutation state utilities
export const getMutationState = <TData, TVariables, E = Error>(
  mutation: UseMutationResult<TData, E, TVariables>
) => {
  return {
    data: mutation.data,
    isLoading: mutation.isPending,
    isError: mutation.isError,
    error: mutation.error ? ErrorHandler.handle(mutation.error) : null,
    isSuccess: mutation.isSuccess,
    mutate: mutation.mutate,
    mutateAsync: mutation.mutateAsync,
    reset: mutation.reset,
  };
};

// Combined loading state for multiple queries
export const getCombinedLoadingState = (queries: UseQueryResult<unknown, unknown>[]) => {
  const isLoading = queries.some(query => query.isLoading);
  const isFetching = queries.some(query => query.isFetching);
  const isError = queries.some(query => query.isError);
  const errors = queries
    .filter(query => query.isError)
    .map(query => ErrorHandler.handle(query.error));
  
  return {
    isLoading,
    isFetching,
    isError,
    errors,
    hasErrors: errors.length > 0,
  };
};
