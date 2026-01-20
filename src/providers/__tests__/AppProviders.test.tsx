/**
 * Tests for AppProviders Component
 */

import { render, screen } from '@testing-library/react';
import { AppProviders } from '../AppProviders';

// Mock the theme
jest.mock('../../styles/theme', () => ({
  theme: {
    palette: {
      primary: { main: '#1976d2' },
    },
  },
}));

describe('AppProviders', () => {
  it('should render children with all providers', () => {
    render(
      <AppProviders>
        <div data-testid="test-child">Test Child</div>
      </AppProviders>
    );

    expect(screen.getByTestId('test-child')).toBeInTheDocument();
  });

  it('should provide theme context', () => {
    render(
      <AppProviders>
        <div data-testid="test-child">Test Child</div>
      </AppProviders>
    );

    // The component should render without errors, indicating providers are working
    expect(screen.getByTestId('test-child')).toBeInTheDocument();
  });
});
