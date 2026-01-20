/**
 * Application Providers Configuration
 * 
 * This module provides all the necessary context providers for the Insurance
 * Claims Management System. It wraps the entire application with essential
 * providers for routing, state management, API caching, and theming.
 * 
 * Providers included:
 * - BrowserRouter: Client-side routing
 * - RecoilRoot: Global state management
 * - QueryClientProvider: Server state management and caching
 * - ThemeProvider: Material-UI theming
 * - CssBaseline: CSS normalization
 * 
 * @component
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components to wrap
 * @returns {JSX.Element} The providers wrapper component
 */

import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RecoilRoot } from "recoil";
import { BrowserRouter } from "react-router-dom";
import { theme } from "../styles/theme";

// Create a single QueryClient instance for the entire application
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Configure default query options for better UX and performance
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
      retry: (failureCount, error) => {
        // Don't retry on 4xx errors (client errors)
        if (error instanceof Error && 'status' in error && typeof error.status === 'number') {
          if (error.status >= 400 && error.status < 500) {
            return false;
          }
        }
        return failureCount < 2;
      },
      refetchOnWindowFocus: false,
      refetchOnMount: true,
      refetchOnReconnect: true,
      // Enable background refetching for better UX
      refetchInterval: false,
      refetchIntervalInBackground: false,
    },
    mutations: {
      // Configure default mutation options
      retry: 1,
      onError: (error) => {
        console.error('Mutation error:', error);
      },
    },
  },
});

/**
 * Main providers component that wraps the application with all necessary contexts
 */
export const AppProviders = ({ children }: { children: React.ReactNode }) => {
  return (
    <BrowserRouter>
      <RecoilRoot>
        <QueryClientProvider client={queryClient}>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
          </ThemeProvider>
        </QueryClientProvider>
      </RecoilRoot>
    </BrowserRouter>
  );
};
