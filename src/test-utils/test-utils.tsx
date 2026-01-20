/* eslint-disable react-refresh/only-export-components */
import React, { type ReactElement } from 'react';
import { render, type RenderOptions } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RecoilRoot } from 'recoil';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

// Create a custom theme for testing
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

// Create a custom render function that includes providers
const AllTheProviders = ({ children }: { children: React.ReactNode }) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
      mutations: {
        retry: false,
      },
    },
  });

  return (
    <QueryClientProvider client={queryClient}>
      <RecoilRoot>
        <BrowserRouter>
          <ThemeProvider theme={theme}>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              {children}
            </LocalizationProvider>
          </ThemeProvider>
        </BrowserRouter>
      </RecoilRoot>
    </QueryClientProvider>
  );
};

const customRender = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) => render(ui, { wrapper: AllTheProviders, ...options });

// Re-export everything
export * from '@testing-library/react';
export { customRender as render };

// Mock data for testing
export const mockClaims = [
  {
    id: '1',
    number: 'CLM001',
    incidentDate: '2024-01-15T00:00:00.000Z',
    createdAt: '2024-01-16T10:30:00.000Z',
    amount: '1500.00',
    holder: 'John Doe',
    policyNumber: 'POL001',
    insuredItem: 'Car',
    description: 'Vehicle accident on highway',
    processingFee: '50.00',
    status: 'Submitted' as const,
  },
  {
    id: '2',
    number: 'CLM002',
    incidentDate: '2024-01-10T00:00:00.000Z',
    createdAt: '2024-01-11T14:20:00.000Z',
    amount: '2500.00',
    holder: 'Jane Smith',
    policyNumber: 'POL002',
    insuredItem: 'House',
    description: 'Water damage from burst pipe',
    processingFee: '75.00',
    status: 'Approved' as const,
  },
  {
    id: '3',
    number: 'CLM003',
    incidentDate: '2024-01-05T00:00:00.000Z',
    createdAt: '2024-01-06T09:15:00.000Z',
    amount: '800.00',
    holder: 'Bob Johnson',
    policyNumber: 'POL003',
    insuredItem: 'Laptop',
    description: 'Theft of personal laptop',
    processingFee: '25.00',
    status: 'Processed' as const,
  },
];

export const mockPolicies = [
  {
    id: '1',
    number: 'POL001',
    holder: 'John Doe',
    status: 'Active',
    finalAmount: '5000.00',
  },
  {
    id: '2',
    number: 'POL002',
    holder: 'Jane Smith',
    status: 'Active',
    finalAmount: '10000.00',
  },
  {
    id: '3',
    number: 'POL003',
    holder: 'Bob Johnson',
    status: 'Active',
    finalAmount: '2000.00',
  },
];

// Helper function to create mock API responses
export const createMockApiResponse = <T,>(data: T) => ({
  data,
  status: 200,
  statusText: 'OK',
  headers: {},
  config: {},
});

// Helper function to wait for async operations
export const waitFor = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Export mock utilities
export * from './mock-utils';
