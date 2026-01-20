/**
 * Axios HTTP Client Configuration
 * 
 * This module provides a configured Axios instance for the Insurance Claims
 * Management System with comprehensive error handling, logging, and request/response
 * interceptors for consistent API communication.
 * 
 * Features:
 * - Pre-configured base URL and timeout settings
 * - Request/response interceptors for logging and error handling
 * - Generic API client methods with TypeScript support
 * - Comprehensive error handling for different error scenarios
 * - Development-friendly logging for debugging
 * 
 * @fileoverview HTTP client configuration and utilities
 */

import axios, { type AxiosRequestConfig, type AxiosResponse } from "axios";

/**
 * Configured Axios instance with default settings
 * 
 * Configuration:
 * - Base URL: Points to the mock JSON server
 * - Timeout: 10 seconds for all requests
 * - Default headers: JSON content type
 */
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8001/api/v1",
  timeout: Number(import.meta.env.VITE_API_TIMEOUT) || 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Request interceptor for logging and authentication
 * 
 * Features:
 * - Logs all outgoing requests for debugging
 * - Can be extended for authentication headers
 * - Error handling for request configuration issues
 */
api.interceptors.request.use(
  (config) => {
    if (import.meta.env.VITE_ENABLE_DEBUG_LOGGING === 'true') {
      console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`);
    }
    return config;
  },
  (error) => {
    if (import.meta.env.VITE_ENABLE_DEBUG_LOGGING === 'true') {
      console.error("❌ Request Error:", error);
    }
    return Promise.reject(error);
  }
);

/**
 * Response interceptor for error handling and logging
 * 
 * Features:
 * - Logs successful responses for debugging
 * - Comprehensive error handling for different error types
 * - Standardized error messages for consistent error handling
 * - Network error detection and handling
 */
api.interceptors.response.use(
  (response: AxiosResponse) => {
    if (import.meta.env.VITE_ENABLE_DEBUG_LOGGING === 'true') {
      console.log(`✅ API Response: ${response.status} ${response.config.url}`);
    }
    return response;
  },
  (error) => {
    if (import.meta.env.VITE_ENABLE_DEBUG_LOGGING === 'true') {
      console.error("❌ Response Error:", error.response?.data || error.message);
    }
    
    // Handle different error types with specific error messages
    if (error.response) {
      // Server responded with error status (4xx, 5xx)
      const message = error.response.data?.error || error.response.data?.message || "Server Error";
      throw new Error(`${error.response.status}: ${message}`);
    } else if (error.request) {
      // Request was made but no response received (network issues)
      throw new Error("Network Error: No response from server");
    } else {
      // Something else happened (configuration error, etc.)
      throw new Error(`Request Error: ${error.message}`);
    }
  }
);

/**
 * Generic API client with typed methods
 * 
 * Provides convenient methods for all HTTP operations with:
 * - TypeScript generics for type safety
 * - Automatic response data extraction
 * - Consistent error handling through interceptors
 */
export const apiClient = {
  /**
   * Perform GET request
   * @param url - Request URL
   * @param config - Optional Axios configuration
   * @returns Promise with response data
   */
  get: <T = unknown>(url: string, config?: AxiosRequestConfig): Promise<T> =>
    api.get(url, config).then((response) => response.data),
    
  /**
   * Perform POST request
   * @param url - Request URL
   * @param data - Request payload
   * @param config - Optional Axios configuration
   * @returns Promise with response data
   */
  post: <T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> =>
    api.post(url, data, config).then((response) => response.data),
    
  /**
   * Perform PUT request
   * @param url - Request URL
   * @param data - Request payload
   * @param config - Optional Axios configuration
   * @returns Promise with response data
   */
  put: <T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> =>
    api.put(url, data, config).then((response) => response.data),
    
  /**
   * Perform PATCH request
   * @param url - Request URL
   * @param data - Request payload
   * @param config - Optional Axios configuration
   * @returns Promise with response data
   */
  patch: <T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> =>
    api.patch(url, data, config).then((response) => response.data),
    
  /**
   * Perform DELETE request
   * @param url - Request URL
   * @param config - Optional Axios configuration
   * @returns Promise with response data
   */
  delete: <T = unknown>(url: string, config?: AxiosRequestConfig): Promise<T> =>
    api.delete(url, config).then((response) => response.data),
};
