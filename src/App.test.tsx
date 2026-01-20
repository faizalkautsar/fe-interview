/**
 * Tests for App Component
 */

import { render, screen } from '@testing-library/react';
import App from './App';

// Mock the providers
jest.mock('./providers/AppProviders', () => ({
  AppProviders: ({ children }: { children: React.ReactNode }) => <div data-testid="app-providers">{children}</div>,
}));

// Mock the routes
jest.mock('./routes', () => ({
  AppRoutes: () => <div data-testid="app-routes">App Routes</div>,
}));

describe('App', () => {
  it('should render the app with providers and routes', () => {
    render(<App />);

    expect(screen.getByTestId('app-providers')).toBeInTheDocument();
    expect(screen.getByTestId('app-routes')).toBeInTheDocument();
  });
});
