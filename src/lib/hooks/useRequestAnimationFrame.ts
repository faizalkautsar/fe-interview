/**
 * RequestAnimationFrame Hook
 *
 * This hook provides a way to defer heavy operations to the next animation frame,
 * preventing blocking of the main thread and improving UI responsiveness.
 *
 * @example
 * ```typescript
 * const MyComponent = () => {
 *   const deferToNextFrame = useRequestAnimationFrame();
 *   
 *   const handleHeavyOperation = () => {
 *     deferToNextFrame(() => {
 *       // Heavy computation here
 *       processLargeDataset();
 *     });
 *   };
 * };
 * ```
 */

import { useCallback, useRef } from 'react';

export function useRequestAnimationFrame() {
  const rafIdRef = useRef<number | null>(null);

  const deferToNextFrame = useCallback((callback: () => void) => {
    // Cancel any pending animation frame
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
    }

    // Schedule the callback for the next animation frame
    rafIdRef.current = requestAnimationFrame(() => {
      callback();
      rafIdRef.current = null;
    });
  }, []);

  const cancelPendingFrame = useCallback(() => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
  }, []);

  // Cleanup on unmount
  const cleanup = useCallback(() => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
    }
  }, []);

  return {
    deferToNextFrame,
    cancelPendingFrame,
    cleanup,
  };
}
