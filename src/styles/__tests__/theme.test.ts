/**
 * Tests for Theme Configuration
 */

import { theme } from '../theme';

describe('Theme', () => {
  it('should have correct primary color', () => {
    expect(theme.palette.primary.main).toBe('#1976d2');
  });

  it('should have correct secondary color', () => {
    expect(theme.palette.secondary.main).toBe('#dc004e');
  });

  it('should have correct background colors', () => {
    expect(theme.palette.background.default).toBe('#fff');
    expect(theme.palette.background.paper).toBe('#fff');
  });

  it('should have correct text colors', () => {
    expect(theme.palette.text.primary).toBe('rgba(0, 0, 0, 0.87)');
    expect(theme.palette.text.secondary).toBe('rgba(0, 0, 0, 0.6)');
  });

  it('should have correct typography configuration', () => {
    expect(theme.typography.h1.fontSize).toBe('6rem');
    expect(theme.typography.h2.fontSize).toBe('3.75rem');
    expect(theme.typography.h3.fontSize).toBe('3rem');
    expect(theme.typography.h4.fontSize).toBe('2.125rem');
    expect(theme.typography.h5.fontSize).toBe('1.5rem');
    expect(theme.typography.h6.fontSize).toBe('1.25rem');
  });

  it('should have correct spacing configuration', () => {
    expect(theme.spacing(1)).toBe('8px');
    expect(theme.spacing(2)).toBe('16px');
    expect(theme.spacing(3)).toBe('24px');
  });

  it('should have correct breakpoints', () => {
    expect(theme.breakpoints.values.xs).toBe(0);
    expect(theme.breakpoints.values.sm).toBe(600);
    expect(theme.breakpoints.values.md).toBe(900);
    expect(theme.breakpoints.values.lg).toBe(1200);
    expect(theme.breakpoints.values.xl).toBe(1536);
  });
});
