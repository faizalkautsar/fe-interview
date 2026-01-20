// API Client
export { api, apiClient } from "./axios";

// Generic Hooks
export {
  useApiGet,
  useApiPost,
  useApiPut,
  useApiPatch,
  useApiDelete,
  useOptimisticUpdate,
} from "./hooks/useApi";

// API Services
export { claimsApi, CLAIMS_ENDPOINTS } from "./api/claimsApi";
export { policiesApi, POLICIES_ENDPOINTS, type Policy } from "./api/policiesApi";

// Utilities
export { ErrorHandler, handleQueryError } from "./utils/errorHandler";
export { getQueryState, getMutationState, getCombinedLoadingState } from "./utils/queryStates";
export { responsiveStyles, combineResponsiveStyles } from "./utils/responsiveStyles";
export { createQueryKeys, CLAIMS_QUERY_KEYS, POLICIES_QUERY_KEYS } from "./utils/queryKeys";
export { ERROR_MESSAGES, formatErrorMessage } from "./constants/errorMessages";
export { commonValidations, validationSchemas } from "./utils/formValidation";
