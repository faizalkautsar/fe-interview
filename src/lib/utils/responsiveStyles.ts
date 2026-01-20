/**
 * Responsive Styles Utilities
 * 
 * This module provides reusable responsive style patterns for Material-UI components
 * to ensure consistent responsive behavior across the Insurance Claims Management System.
 * It reduces code duplication and provides a centralized location for common responsive patterns.
 * 
 * Features:
 * - Pre-defined responsive style patterns
 * - Material-UI breakpoint system integration
 * - Style combination utilities
 * - Type-safe style objects
 * 
 * @fileoverview Responsive style patterns and utilities
 */

/**
 * Common responsive style patterns for consistent UI behavior
 * 
 * These patterns follow Material-UI's breakpoint system:
 * - xs: 0px and up (mobile)
 * - sm: 600px and up (tablet)
 * - md: 900px and up (desktop)
 * - lg: 1200px and up (large desktop)
 * - xl: 1536px and up (extra large desktop)
 */
export const responsiveStyles = {
  // Common responsive width patterns
  fullWidthMobile: {
    width: { xs: "100%", sm: "auto" }
  },
  fullWidthMobileMd: {
    width: { xs: "100%", md: "auto" }
  },
  
  // Common responsive direction patterns
  columnToRow: {
    direction: { xs: "column", md: "row" }
  },
  columnToRowSm: {
    direction: { xs: "column", sm: "row" }
  },
  
  // Common responsive flex direction patterns
  columnToRowFlex: {
    flexDirection: { xs: "column", md: "row" }
  },
  columnReverseToRow: {
    flexDirection: { xs: "column-reverse", md: "row" }
  },
  
  // Common responsive alignment patterns
  stretchToCenter: {
    alignItems: { xs: "stretch", md: "center" }
  },
  flexStartToCenter: {
    alignItems: { xs: "flex-start", md: "center" }
  },
  
  // Common responsive justification patterns
  stretchToFlexEnd: {
    justifyContent: { xs: "stretch", md: "flex-end" }
  }
} as const;

/**
 * Helper function to combine multiple responsive styles
 * 
 * This utility function allows combining multiple style objects while filtering out
 * undefined values, making it safe to conditionally include styles.
 * 
 * @param styles - Array of style objects to combine
 * @returns Combined style object
 * 
 * @example
 * ```typescript
 * const combinedStyles = combineResponsiveStyles(
 *   responsiveStyles.fullWidthMobile,
 *   responsiveStyles.columnToRow,
 *   someCondition ? { margin: 2 } : undefined
 * );
 * ```
 */
export const combineResponsiveStyles = (...styles: Array<Record<string, unknown> | undefined>) => {
  return styles.filter(Boolean).reduce((acc, style) => ({ ...acc, ...style }), {});
};
