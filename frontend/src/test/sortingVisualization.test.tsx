// @vitest-environment jsdom

import { act, renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useSortingVisualization } from '@/hooks/useSortingVisualization';

describe('useSortingVisualization', () => {
  it('clears comparison results when the dataset changes', async () => {
    const { result } = renderHook(() => useSortingVisualization());

    await act(async () => {
      await result.current.compareAll();
    });

    expect(Object.values(result.current.comparisonResults).every(Boolean)).toBe(true);

    act(() => {
      result.current.setDatasetType('sorted');
    });

    await waitFor(() => {
      expect(Object.values(result.current.comparisonResults).every((entry) => entry === null)).toBe(true);
    });
  });
});
