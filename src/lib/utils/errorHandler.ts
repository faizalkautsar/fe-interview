import { AxiosError } from "axios";

// Error types
export interface ApiError {
  message: string;
  status?: number;
  code?: string;
  details?: unknown;
}

// Error handler utility
export class ErrorHandler {
  static handle(error: unknown): ApiError {
    console.error("ErrorHandler:", error);

    // Axios error
    if (error instanceof AxiosError) {
      return {
        message: error.response?.data?.error || error.response?.data?.message || error.message,
        status: error.response?.status,
        code: error.code,
        details: error.response?.data,
      };
    }

    // Standard Error
    if (error instanceof Error) {
      return {
        message: error.message,
      };
    }

    // Unknown error
    return {
      message: "An unexpected error occurred",
    };
  }

  static getErrorMessage(error: unknown): string {
    return this.handle(error).message;
  }

  static isNetworkError(error: unknown): boolean {
    if (error instanceof AxiosError) {
      return !error.response;
    }
    return false;
  }

  static isServerError(error: unknown): boolean {
    if (error instanceof AxiosError) {
      return !!error.response && error.response.status >= 500;
    }
    return false;
  }

  static isClientError(error: unknown): boolean {
    if (error instanceof AxiosError) {
      return !!error.response && error.response.status >= 400 && error.response.status < 500;
    }
    return false;
  }
}

// React Query error handler
export const handleQueryError = (error: unknown) => {
  const apiError = ErrorHandler.handle(error);
  
  // You can add custom error handling here
  // For example, show toast notifications, redirect to error page, etc.
  
  return apiError;
};
