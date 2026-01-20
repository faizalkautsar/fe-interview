/**
 * Tests for App Routes
 */

import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from '../index';

// Mock the lazy components
jest.mock('../../components/lazy', () => ({
  LazyClaimListPage: () => <div data-testid="claim-list-page">Claim List Page</div>,
  LazyCreateClaimPage: () => <div data-testid="create-claim-page">Create Claim Page</div>,
}));

// Mock the theme
jest.mock('../../styles/theme', () => ({
  theme: {
    palette: {
      primary: { main: '#1976d2' },
    },
  },
}));

// Mock the providers
jest.mock('../../providers/AppProviders', () => ({
  AppProviders: ({ children }: { children: React.ReactNode }) => <div data-testid="app-providers">{children}</div>,
}));

describe('AppRoutes', () => {
  it('should render the app with providers', () => {
    render(
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    );

    expect(screen.getByTestId('app-providers')).toBeInTheDocument();
  });

  it('should render claim list page by default', () => {
    render(
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    );

    expect(screen.getByTestId('claim-list-page')).toBeInTheDocument();
  });
});
