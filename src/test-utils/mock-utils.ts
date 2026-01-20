// Common mock utilities to reduce duplication across tests

export const createMockQueryResult = (overrides: Partial<Record<string, unknown>> = {}) => ({
  data: undefined,
  isLoading: false,
  isFetching: false,
  isError: false,
  error: null,
  isSuccess: false,
  refetch: jest.fn(),
  ...overrides,
});

export const createMockMutationResult = (overrides: Partial<Record<string, unknown>> = {}) => ({
  mutateAsync: jest.fn(),
  mutate: jest.fn(),
  isPending: false,
  isError: false,
  error: null,
  isSuccess: false,
  data: undefined,
  reset: jest.fn(),
  ...overrides,
});

export const createMockApiClient = () => ({
  get: jest.fn(),
  post: jest.fn(),
  put: jest.fn(),
  patch: jest.fn(),
  delete: jest.fn(),
});

export const createMockSearchParams = (params: string = '') => [
  new URLSearchParams(params),
  jest.fn()
];

// Common test setup function
export const setupTestMocks = () => {
  jest.clearAllMocks();
};
