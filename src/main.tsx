/**
 * Application Entry Point
 * 
 * This is the main entry point for the Insurance Claims Management System.
 * It initializes the React application with all necessary providers and
 * renders the root App component.
 * 
 * Features:
 * - React StrictMode for development warnings
 * - AppProviders wrapper for global state management
 * - TypeScript support with proper type assertions
 * 
 * @fileoverview Application bootstrap and initialization
 */

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { AppProviders } from "./providers/AppProviders";

// Initialize the React application
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AppProviders>
      <App />
    </AppProviders>
  </React.StrictMode>
);
