import { describe, expect, it } from 'vitest';
import { generateDataset, parseManualInput } from '@/lib/datasets';

describe('manual datasets', () => {
  it('accepts whole numbers from 1 to 100 and reports skipped values', () => {
    const input = '42, 17 89, 0, 101, -3, 3.5, nope';

    expect(parseManualInput(input)).toEqual({
      values: [42, 17, 89],
      invalidCount: 5,
    });
    expect(generateDataset('manual', 10, undefined, input)).toEqual([42, 17, 89]);
  });
});
