export type SortStep = {
  array: number[];
  comparing: number[];
  swapping: number[];
  sorted: number[];
  pivot?: number;
  message: string;
};

export function getStepMetricDelta(step: SortStep): { comparisons: number; swaps: number } {
  const isComparison =
    step.message.startsWith('Comparing') ||
    step.message.startsWith('Finding minimum');
  return {
    comparisons: isComparison ? 1 : 0,
    swaps: step.swapping.length > 0 ? 1 : 0,
  };
}

export type SortResult = {
  steps: SortStep[];
  comparisons: number;
  swaps: number;
};

// Optimized Bubble Sort with early termination - O(n) best, O(n²) worst
export function* bubbleSort(arr: number[]): Generator<SortStep> {
  const array = [...arr];
  const n = array.length;
  let comparisons = 0;
  let swaps = 0;
  const sorted: number[] = [];

  if (n <= 1) {
    yield {
      array: [...array],
      comparing: [],
      swapping: [],
      sorted: n === 1 ? [0] : [],
      message: n === 1 ? 'Array with 1 element is already sorted.' : 'Empty array.',
    };
    return;
  }

  for (let i = 0; i < n - 1; i++) {
    let swappedInPass = false;
    for (let j = 0; j < n - i - 1; j++) {
      comparisons++;
      yield {
        array: [...array],
        comparing: [j, j + 1],
        swapping: [],
        sorted: [...sorted],
        message: `Comparing indices ${j} (${array[j]}) and ${j + 1} (${array[j + 1]})`,
      };

      if (array[j] > array[j + 1]) {
        swaps++;
        swappedInPass = true;
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
        yield {
          array: [...array],
          comparing: [],
          swapping: [j, j + 1],
          sorted: [...sorted],
          message: `Swapping ${array[j + 1]} and ${array[j]}`,
        };
      }
    }
    sorted.push(n - 1 - i);

    if (!swappedInPass) {
      break;
    }
  }

  yield {
    array: [...array],
    comparing: [],
    swapping: [],
    sorted: Array.from({ length: n }, (_, i) => i),
    message: `Bubble Sort complete! Total comparisons: ${comparisons}, swaps: ${swaps}`,
  };
}

// Selection Sort - O(n²) comparisons, O(n) swaps
export function* selectionSort(arr: number[]): Generator<SortStep> {
  const array = [...arr];
  const n = array.length;
  let comparisons = 0;
  let swaps = 0;
  const sorted: number[] = [];

  if (n <= 1) {
    yield {
      array: [...array],
      comparing: [],
      swapping: [],
      sorted: n === 1 ? [0] : [],
      message: n === 1 ? 'Array with 1 element is already sorted.' : 'Empty array.',
    };
    return;
  }

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    
    for (let j = i + 1; j < n; j++) {
      comparisons++;
      yield {
        array: [...array],
        comparing: [minIdx, j],
        swapping: [],
        sorted: [...sorted],
        message: `Finding minimum: comparing ${array[minIdx]} with ${array[j]}`,
      };

      if (array[j] < array[minIdx]) {
        minIdx = j;
      }
    }

    if (minIdx !== i) {
      swaps++;
      [array[i], array[minIdx]] = [array[minIdx], array[i]];
      yield {
        array: [...array],
        comparing: [],
        swapping: [i, minIdx],
        sorted: [...sorted],
        message: `Placing minimum ${array[i]} at position ${i}`,
      };
    }
    sorted.push(i);
  }
  sorted.push(n - 1);

  yield {
    array: [...array],
    comparing: [],
    swapping: [],
    sorted: Array.from({ length: n }, (_, i) => i),
    message: `Selection Sort complete! Total comparisons: ${comparisons}, swaps: ${swaps}`,
  };
}

// Insertion Sort - O(n) best, O(n²) worst
export function* insertionSort(arr: number[]): Generator<SortStep> {
  const array = [...arr];
  const n = array.length;
  let comparisons = 0;
  let swaps = 0;
  const sorted: number[] = [0];

  if (n <= 1) {
    yield {
      array: [...array],
      comparing: [],
      swapping: [],
      sorted: n === 1 ? [0] : [],
      message: n === 1 ? 'Array with 1 element is already sorted.' : 'Empty array.',
    };
    return;
  }

  for (let i = 1; i < n; i++) {
    const key = array[i];
    let j = i - 1;

    yield {
      array: [...array],
      comparing: [i],
      swapping: [],
      sorted: [...sorted],
      message: `Selecting key element ${key} at index ${i} to insert into sorted prefix`,
    };

    while (j >= 0) {
      comparisons++;
      yield {
        array: [...array],
        comparing: [j, j + 1],
        swapping: [],
        sorted: [...sorted],
        message: `Comparing sorted element ${array[j]} with key ${key}`,
      };

      if (array[j] > key) {
        swaps++;
        array[j + 1] = array[j];
        yield {
          array: [...array],
          comparing: [],
          swapping: [j, j + 1],
          sorted: [...sorted],
          message: `Shifting ${array[j + 1]} right to index ${j + 1}`,
        };
        j--;
      } else {
        break;
      }
    }
    
    array[j + 1] = key;
    sorted.push(i);
  }

  yield {
    array: [...array],
    comparing: [],
    swapping: [],
    sorted: Array.from({ length: n }, (_, i) => i),
    message: `Insertion Sort complete! Total comparisons: ${comparisons}, writes/shifts: ${swaps}`,
  };
}

// Merge Sort - O(n log n) divide and conquer
export function* mergeSort(arr: number[]): Generator<SortStep> {
  const array = [...arr];
  const n = array.length;
  let comparisons = 0;
  let swaps = 0;
  const sorted: number[] = [];

  if (n <= 1) {
    yield {
      array: [...array],
      comparing: [],
      swapping: [],
      sorted: n === 1 ? [0] : [],
      message: n === 1 ? 'Array with 1 element is already sorted.' : 'Empty array.',
    };
    return;
  }

  function* mergeSortHelper(start: number, end: number): Generator<SortStep> {
    if (start >= end) return;

    const mid = Math.floor((start + end) / 2);

    yield* mergeSortHelper(start, mid);
    yield* mergeSortHelper(mid + 1, end);

    const left = array.slice(start, mid + 1);
    const right = array.slice(mid + 1, end + 1);
    let i = 0;
    let j = 0;
    let k = start;

    yield {
      array: [...array],
      comparing: Array.from({ length: end - start + 1 }, (_, idx) => start + idx),
      swapping: [],
      sorted: [...sorted],
      message: `Merging subarrays [${start}..${mid}] and [${mid + 1}..${end}]`,
    };

    while (i < left.length && j < right.length) {
      comparisons++;
      yield {
        array: [...array],
        comparing: [start + i, mid + 1 + j],
        swapping: [],
        sorted: [...sorted],
        message: `Comparing ${left[i]} and ${right[j]}`,
      };

      if (left[i] <= right[j]) {
        array[k] = left[i];
        i++;
      } else {
        array[k] = right[j];
        j++;
      }
      swaps++;
      yield {
        array: [...array],
        comparing: [],
        swapping: [k],
        sorted: [...sorted],
        message: `Writing ${array[k]} to merged index ${k}`,
      };
      k++;
    }

    while (i < left.length) {
      array[k] = left[i];
      swaps++;
      yield {
        array: [...array],
        comparing: [],
        swapping: [k],
        sorted: [...sorted],
        message: `Copying remaining left item ${array[k]} to index ${k}`,
      };
      i++;
      k++;
    }

    while (j < right.length) {
      array[k] = right[j];
      swaps++;
      yield {
        array: [...array],
        comparing: [],
        swapping: [k],
        sorted: [...sorted],
        message: `Copying remaining right item ${array[k]} to index ${k}`,
      };
      j++;
      k++;
    }
  }

  yield* mergeSortHelper(0, n - 1);

  yield {
    array: [...array],
    comparing: [],
    swapping: [],
    sorted: Array.from({ length: n }, (_, i) => i),
    message: `Merge Sort complete! Total comparisons: ${comparisons}, writes: ${swaps}`,
  };
}

// Quick Sort - O(n log n) average, O(n²) worst
export function* quickSort(arr: number[]): Generator<SortStep> {
  const array = [...arr];
  const n = array.length;
  let comparisons = 0;
  let swaps = 0;
  const sorted: number[] = [];

  if (n <= 1) {
    yield {
      array: [...array],
      comparing: [],
      swapping: [],
      sorted: n === 1 ? [0] : [],
      message: n === 1 ? 'Array with 1 element is already sorted.' : 'Empty array.',
    };
    return;
  }

  function* quickSortHelper(low: number, high: number): Generator<SortStep> {
    if (low < high) {
      const pivot = array[high];
      yield {
        array: [...array],
        comparing: [],
        swapping: [],
        sorted: [...sorted],
        pivot: high,
        message: `Selecting pivot element ${pivot} at index ${high}`,
      };

      let i = low - 1;

      for (let j = low; j < high; j++) {
        comparisons++;
        yield {
          array: [...array],
          comparing: [j, high],
          swapping: [],
          sorted: [...sorted],
          pivot: high,
          message: `Comparing element ${array[j]} at index ${j} with pivot ${pivot}`,
        };

        if (array[j] < pivot) {
          i++;
          if (i !== j) {
            swaps++;
            [array[i], array[j]] = [array[j], array[i]];
            yield {
              array: [...array],
              comparing: [],
              swapping: [i, j],
              sorted: [...sorted],
              pivot: high,
              message: `Swapping smaller element ${array[i]} to left partition at index ${i}`,
            };
          }
        }
      }

      if (i + 1 !== high) {
        swaps++;
        [array[i + 1], array[high]] = [array[high], array[i + 1]];
        yield {
          array: [...array],
          comparing: [],
          swapping: [i + 1, high],
          sorted: [...sorted],
          pivot: i + 1,
          message: `Placing pivot ${pivot} at final partitioned index ${i + 1}`,
        };
      } else {
        yield {
          array: [...array],
          comparing: [],
          swapping: [],
          sorted: [...sorted],
          pivot: i + 1,
          message: `Pivot ${pivot} remains at final partitioned index ${i + 1}`,
        };
      }

      const pivotIdx = i + 1;
      if (!sorted.includes(pivotIdx)) {
        sorted.push(pivotIdx);
      }

      yield* quickSortHelper(low, pivotIdx - 1);
      yield* quickSortHelper(pivotIdx + 1, high);
    } else if (low === high && !sorted.includes(low)) {
      sorted.push(low);
    }
  }

  yield* quickSortHelper(0, n - 1);

  yield {
    array: [...array],
    comparing: [],
    swapping: [],
    sorted: Array.from({ length: n }, (_, i) => i),
    message: `Quick Sort complete! Total comparisons: ${comparisons}, swaps: ${swaps}`,
  };
}

export type AlgorithmName = 'bubble' | 'selection' | 'insertion' | 'merge' | 'quick';

export const algorithms: Record<AlgorithmName, {
  name: string;
  fn: (arr: number[]) => Generator<SortStep>;
  color: string;
  gradient: string;
}> = {
  bubble: {
    name: 'Bubble Sort',
    fn: bubbleSort,
    color: '#2563EB',
    gradient: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
  },
  selection: {
    name: 'Selection Sort',
    fn: selectionSort,
    color: '#2563EB',
    gradient: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
  },
  insertion: {
    name: 'Insertion Sort',
    fn: insertionSort,
    color: '#2563EB',
    gradient: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
  },
  merge: {
    name: 'Merge Sort',
    fn: mergeSort,
    color: '#2563EB',
    gradient: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
  },
  quick: {
    name: 'Quick Sort',
    fn: quickSort,
    color: '#2563EB',
    gradient: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
  },
};

export const algorithmInfo: Record<AlgorithmName, {
  principle: string;
  bestTime: string;
  avgTime: string;
  worstTime: string;
  space: string;
  stability: 'Stable' | 'Unstable';
  bestFor: string;
  notSuitableFor: string;
}> = {
  bubble: {
    principle: 'Repeatedly compares adjacent elements and swaps them if out of order. With early-exit optimization, terminates in O(n) when already sorted.',
    bestTime: 'O(n)',
    avgTime: 'O(n²)',
    worstTime: 'O(n²)',
    space: 'O(1)',
    stability: 'Stable',
    bestFor: 'Educational visualization, detecting already-sorted arrays',
    notSuitableFor: 'Large datasets due to quadratic comparisons',
  },
  selection: {
    principle: 'Scans the unsorted prefix to locate the minimum element and places it into position with at most O(n) total memory swaps.',
    bestTime: 'O(n²)',
    avgTime: 'O(n²)',
    worstTime: 'O(n²)',
    space: 'O(1)',
    stability: 'Unstable',
    bestFor: 'Minimizing memory write operations (EEPROM / Flash storage)',
    notSuitableFor: 'Nearly sorted arrays where O(n²) comparisons cannot be skipped',
  },
  insertion: {
    principle: 'Sequentially inserts each key into its correct sorted location by shifting larger elements one position to the right.',
    bestTime: 'O(n)',
    avgTime: 'O(n²)',
    worstTime: 'O(n²)',
    space: 'O(1)',
    stability: 'Stable',
    bestFor: 'Nearly-sorted data, online streaming inputs, small sub-arrays',
    notSuitableFor: 'Reverse-sorted large datasets',
  },
  merge: {
    principle: 'Recursively divides the array into halves until singletons remain, then merges sorted sub-arrays in linear time.',
    bestTime: 'O(n log n)',
    avgTime: 'O(n log n)',
    worstTime: 'O(n log n)',
    space: 'O(n)',
    stability: 'Stable',
    bestFor: 'Guaranteed O(n log n) performance, external disk sorting, linked lists',
    notSuitableFor: 'Strictly memory-constrained embedded environments',
  },
  quick: {
    principle: 'Partitions elements around a pivot into smaller and larger subsets, then recursively sorts each partition in-place.',
    bestTime: 'O(n log n)',
    avgTime: 'O(n log n)',
    worstTime: 'O(n²)',
    space: 'O(log n)',
    stability: 'Unstable',
    bestFor: 'General-purpose in-place sorting with high CPU cache locality',
    notSuitableFor: 'Adversarial inputs without pivot randomization, stable sorting needs',
  },
};
