/**
 * Application Routing Configuration
 * 
 * This module defines the main routing structure for the Insurance Claims
 * Management System. It implements lazy loading for optimal performance and
 * provides a centralized loading state for all routes.
 * 
 * Features:
 * - Lazy loading of page components for code splitting
 * - Suspense fallback with Material-UI loading indicator
 * - Clean route definitions for claims management
 * 
 * Routes:
 * - "/" - Claims List Page (default route)
 * - "/claims/new" - Create New Claim Page
 * 
 * @component
 * @returns {JSX.Element} The routing configuration component
 */

import { Suspense, lazy } from "react";
import { Route, Routes } from "react-router-dom";
import { CircularProgress, Box } from "@mui/material";

// Lazy load page components for optimal bundle splitting
const ClaimListPage = lazy(
  () => import("../features/claims/pages/ClaimListPage")
);
const CreateClaimPage = lazy(
  () => import("../features/claims/pages/CreateClaimPage")
);

/**
 * Main routing component that defines application routes
 * with lazy loading and suspense fallback
 */
const AppRoutes = () => {
  return (
    <Suspense
      fallback={
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          height="100vh"
        >
          <CircularProgress />
        </Box>
      }
    >
      <Routes>
        {/* Default route - Claims List Page */}
        <Route path="/" element={<ClaimListPage />} />
        
        {/* Create new claim route */}
        <Route path="/claims/new" element={<CreateClaimPage />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
