/**
 * Material-UI Theme Configuration
 * 
 * This module defines the custom theme for the Insurance Claims Management System.
 * It provides consistent styling, colors, and component defaults throughout the application.
 * 
 * Theme features:
 * - Custom color palette optimized for insurance/business applications
 * - Professional blue primary color for trust and reliability
 * - Accent red secondary color for important actions and alerts
 * - Consistent spacing and typography defaults
 * 
 * @fileoverview Material-UI theme configuration
 */

import { createTheme } from "@mui/material/styles";

/**
 * Custom Material-UI theme for the Insurance Claims Management System
 * 
 * Color scheme:
 * - Primary: Professional blue (#1976d2) - conveys trust and reliability
 * - Secondary: Accent red (#dc004e) - used for important actions and alerts
 */
export const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2", // Professional blue for primary actions
    },
    secondary: {
      main: "#dc004e", // Accent red for secondary actions and alerts
    },
  },
  // Additional theme customizations can be added here
  // such as typography, spacing, component overrides, etc.
});
