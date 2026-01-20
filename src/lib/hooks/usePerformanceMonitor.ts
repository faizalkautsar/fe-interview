/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * Performance Monitoring Hook
 * 
 * This hook provides performance monitoring capabilities for React components,
 * including render timing, memory usage tracking, and performance metrics.
 * 
 * Features:
 * - Component render timing
 * - Memory usage monitoring
 * - Performance metrics collection
 * - Development-only monitoring
 * 
 * @example
 * ```typescript
 * const MyComponent = () => {
 *   usePerformanceMonitor('MyComponent');
 *   // Component logic
 * };
 * ```
 */

import { useEffect, useRef } from 'react';

interface PerformanceMetrics {
  renderCount: number;
  averageRenderTime: number;
  lastRenderTime: number;
  memoryUsage?: number;
}

export function usePerformanceMonitor(componentName: string, enabled: boolean = import.meta.env.VITE_ENABLE_PERFORMANCE_MONITORING === 'true') {
  const renderCount = useRef(0);
  const renderTimes = useRef<number[]>([]);
  const startTime = useRef<number>(0);

  useEffect(() => {
    if (!enabled) return;

    // Start timing
    startTime.current = performance.now();

    // Track memory usage if available
    const memoryUsage = (performance as any).memory?.usedJSHeapSize;

    return () => {
      // End timing
      const endTime = performance.now();
      const renderTime = endTime - startTime.current;

      renderCount.current += 1;
      renderTimes.current.push(renderTime);

      // Keep only last 10 render times for average calculation
      if (renderTimes.current.length > 10) {
        renderTimes.current = renderTimes.current.slice(-10);
      }

      const averageRenderTime = renderTimes.current.reduce((a, b) => a + b, 0) / renderTimes.current.length;

      const metrics: PerformanceMetrics = {
        renderCount: renderCount.current,
        averageRenderTime,
        lastRenderTime: renderTime,
        memoryUsage,
      };

      // Log performance metrics in development
      if (import.meta.env.VITE_DEBUG_PERFORMANCE === 'true') {
        console.group(`🚀 Performance: ${componentName}`);
        console.log(`Render Count: ${metrics.renderCount}`);
        console.log(`Last Render Time: ${metrics.lastRenderTime.toFixed(2)}ms`);
        console.log(`Average Render Time: ${metrics.averageRenderTime.toFixed(2)}ms`);
        if (metrics.memoryUsage) {
          console.log(`Memory Usage: ${(metrics.memoryUsage / 1024 / 1024).toFixed(2)}MB`);
        }
        console.groupEnd();

        // Warn about potential performance issues
        if (metrics.lastRenderTime > 16) {
          console.warn(`⚠️ Slow render detected: ${metrics.lastRenderTime.toFixed(2)}ms (target: <16ms for 60fps)`);
        }
        if (metrics.averageRenderTime > 16) {
          console.warn(`⚠️ Consistently slow renders: ${metrics.averageRenderTime.toFixed(2)}ms average`);
        }
      }
    };
  });

  return {
    renderCount: renderCount.current,
    averageRenderTime: renderTimes.current.length > 0 
      ? renderTimes.current.reduce((a, b) => a + b, 0) / renderTimes.current.length 
      : 0,
  };
}
