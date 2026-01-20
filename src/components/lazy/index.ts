/**
 * Lazy Loading Components
 * 
 * This module provides lazy-loaded versions of heavy components to improve
 * initial bundle size and loading performance. Components are loaded on-demand
 * when they're actually needed.
 * 
 * Benefits:
 * - Smaller initial bundle size
 * - Faster initial page load
 * - Better code splitting
 * - Improved performance metrics
 */

import { lazy } from 'react';

// Lazy load heavy components
export const DataTable = lazy(() => import('../DataTable/DataTable'));
export const ClaimsDataTable = lazy(() => import('../../features/claims/components/ClaimsDataTable'));
export const WelcomeModal = lazy(() => import('../WelcomeModal/WelcomeModal'));

// Lazy load form components (if they become heavy)
export const FormField = lazy(() => import('../forms/FormField'));
export const DateField = lazy(() => import('../forms/DateField'));

// Lazy load page components
export const ClaimListPage = lazy(() => import('../../features/claims/pages/ClaimListPage'));
export const CreateClaimPage = lazy(() => import('../../features/claims/pages/CreateClaimPage'));
