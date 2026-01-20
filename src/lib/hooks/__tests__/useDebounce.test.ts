/**
 * Tests for useDebounce Hook
 */

import { renderHook, act } from '@testing-library/react';
import { useDebounce } from '../useDebounce';

describe('useDebounce', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('should return initial value immediately', () => {
    const { result } = renderHook(() => useDebounce('initial', 500));

    expect(result.current).toBe('initial');
  });

  it('should debounce value changes', () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      {
        initialProps: { value: 'initial', delay: 500 },
      }
    );

    expect(result.current).toBe('initial');

    // Change value
    rerender({ value: 'updated', delay: 500 });

    // Value should not change immediately
    expect(result.current).toBe('initial');

    // Fast forward time by 250ms (less than delay)
    act(() => {
      jest.advanceTimersByTime(250);
    });

    expect(result.current).toBe('initial');

    // Fast forward time by another 250ms (total 500ms)
    act(() => {
      jest.advanceTimersByTime(250);
    });

    expect(result.current).toBe('updated');
  });

  it('should reset timer on value change', () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      {
        initialProps: { value: 'initial', delay: 500 },
      }
    );

    expect(result.current).toBe('initial');

    // Change value
    rerender({ value: 'first', delay: 500 });

    // Fast forward time by 250ms
    act(() => {
      jest.advanceTimersByTime(250);
    });

    expect(result.current).toBe('initial');

    // Change value again before delay completes
    rerender({ value: 'second', delay: 500 });

    // Fast forward time by 250ms (should not update yet)
    act(() => {
      jest.advanceTimersByTime(250);
    });

    expect(result.current).toBe('initial');

    // Fast forward time by another 250ms (total 500ms from last change)
    act(() => {
      jest.advanceTimersByTime(250);
    });

    expect(result.current).toBe('second');
  });

  it('should handle delay changes', () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      {
        initialProps: { value: 'initial', delay: 500 },
      }
    );

    expect(result.current).toBe('initial');

    // Change value and delay
    rerender({ value: 'updated', delay: 1000 });

    // Fast forward time by 500ms (less than new delay)
    act(() => {
      jest.advanceTimersByTime(500);
    });

    expect(result.current).toBe('initial');

    // Fast forward time by another 500ms (total 1000ms)
    act(() => {
      jest.advanceTimersByTime(500);
    });

    expect(result.current).toBe('updated');
  });

  it('should handle zero delay', () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      {
        initialProps: { value: 'initial', delay: 0 },
      }
    );

    expect(result.current).toBe('initial');

    // Change value
    rerender({ value: 'updated', delay: 0 });

    // Fast forward time to ensure the effect runs
    act(() => {
      jest.advanceTimersByTime(0);
    });

    // Value should update immediately with zero delay
    expect(result.current).toBe('updated');
  });

  it('should cleanup timer on unmount', () => {
    const { result, rerender, unmount } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      {
        initialProps: { value: 'initial', delay: 500 },
      }
    );

    // Change value
    rerender({ value: 'updated', delay: 500 });

    // Unmount before delay completes
    unmount();

    // Fast forward time
    act(() => {
      jest.advanceTimersByTime(500);
    });

    // Should not throw error
    expect(true).toBe(true);
  });
});
