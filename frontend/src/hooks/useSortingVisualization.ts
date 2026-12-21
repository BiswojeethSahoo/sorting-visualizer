import { useState, useCallback, useRef, useEffect } from 'react';
import { SortStep, AlgorithmName, algorithms, getStepMetricDelta } from '@/lib/sortingAlgorithms';
import { DatasetType, IrisColumn, generateDataset } from '@/lib/datasets';
import { AlgorithmMetrics } from '@/components/PerformanceComparison';

const emptyComparisonResults: Record<AlgorithmName, AlgorithmMetrics | null> = {
  bubble: null,
  selection: null,
  insertion: null,
  merge: null,
  quick: null,
};

export const useSortingVisualization = () => {
  const [algorithm, setAlgorithm] = useState<AlgorithmName>('bubble');
  const [datasetType, setDatasetType] = useState<DatasetType>('random');
  const [datasetSize, setDatasetSize] = useState(30);
  const [irisColumn, setIrisColumn] = useState<IrisColumn>('sepalLength');
  const [manualInput, setManualInput] = useState('42, 17, 89, 3, 56, 28, 91, 12, 67, 34');
  const [speed, setSpeed] = useState(150);

  const [data, setData] = useState<number[]>([]);
  const [currentStep, setCurrentStep] = useState<SortStep | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const [comparisons, setComparisons] = useState(0);
  const [swaps, setSwaps] = useState(0);
  const [time, setTime] = useState(0);
  const [stepCount, setStepCount] = useState(0);
  const [totalSteps, setTotalSteps] = useState(0);

  const [comparisonResults, setComparisonResults] = useState(emptyComparisonResults);

  const animationRef = useRef<number | null>(null);
  const generatorRef = useRef<Generator<SortStep> | null>(null);
  const startTimeRef = useRef<number>(0);
  const stepsRef = useRef<SortStep[]>([]);
  const timeoutRef = useRef<number | null>(null);
  const runIdRef = useRef(0);

  const cancelScheduledAnimation = useCallback(() => {
    runIdRef.current++;
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  }, []);

  useEffect(() => {
    return cancelScheduledAnimation;
  }, [cancelScheduledAnimation]);

  // Generate initial data
  useEffect(() => {
    cancelScheduledAnimation();
    setIsRunning(false);
    const newData = generateDataset(datasetType, datasetSize, irisColumn, manualInput);
    setData(newData);
    setCurrentStep(null);
    setComparisons(0);
    setSwaps(0);
    setTime(0);
    setStepCount(0);
    setTotalSteps(0);
    setComparisonResults({ ...emptyComparisonResults });
  }, [datasetType, datasetSize, irisColumn, manualInput, cancelScheduledAnimation]);

  const reset = useCallback(() => {
    runIdRef.current++;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    generatorRef.current = null;
    stepsRef.current = [];
    
    const newData = generateDataset(datasetType, datasetSize, irisColumn, manualInput);
    setData(newData);
    setCurrentStep(null);
    setIsRunning(false);
    setComparisons(0);
    setSwaps(0);
    setTime(0);
    setStepCount(0);
    setTotalSteps(0);
    setComparisonResults({ ...emptyComparisonResults });
  }, [datasetType, datasetSize, irisColumn, manualInput]);

  const start = useCallback(() => {
    if (data.length === 0 || isRunning) return;
    const runId = ++runIdRef.current;

    // Reset metrics
    setComparisons(0);
    setSwaps(0);
    setStepCount(0);
    startTimeRef.current = performance.now();

    // Generate all steps first
    const algoFn = algorithms[algorithm].fn;
    const generator = algoFn([...data]);
    stepsRef.current = Array.from(generator);
    setTotalSteps(stepsRef.current.length);

    let currentIndex = 0;
    let localComparisons = 0;
    let localSwaps = 0;

    setIsRunning(true);

    const animate = () => {
      if (runId !== runIdRef.current) return;
      if (currentIndex >= stepsRef.current.length) {
        setIsRunning(false);
        setTime(performance.now() - startTimeRef.current);
        return;
      }

      const step = stepsRef.current[currentIndex];
      setCurrentStep(step);
      setStepCount(currentIndex + 1);
      setTime(performance.now() - startTimeRef.current);

      // Count comparisons and swaps
      const delta = getStepMetricDelta(step);
      localComparisons += delta.comparisons;
      localSwaps += delta.swaps;
      setComparisons(localComparisons);
      setSwaps(localSwaps);

      currentIndex++;

      // Calculate delay - slower for educational purposes
      const delay = Math.max(50, 1000 - speed);
      
      timeoutRef.current = window.setTimeout(() => {
        if (runId !== runIdRef.current) return;
        animationRef.current = requestAnimationFrame(animate);
      }, delay) as unknown as number;
    };

    animationRef.current = requestAnimationFrame(animate);
  }, [data, algorithm, speed, isRunning]);

  const stop = useCallback(() => {
    runIdRef.current++;
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsRunning(false);
  }, []);

  const compareAll = useCallback(async () => {
    if (data.length === 0) return;

    const results: Record<AlgorithmName, AlgorithmMetrics | null> = { ...emptyComparisonResults };

    const algorithmNames = Object.keys(algorithms) as AlgorithmName[];

    for (const algoName of algorithmNames) {
      const algoFn = algorithms[algoName].fn;
      const testData = [...data];

      const startTime = performance.now();
      let comparisons = 0;
      let swaps = 0;
      for (const step of algoFn(testData)) {
        const delta = getStepMetricDelta(step);
        comparisons += delta.comparisons;
        swaps += delta.swaps;
      }
      const endTime = performance.now();

      results[algoName] = {
        time: endTime - startTime,
        comparisons,
        swaps,
      };
    }

    setComparisonResults(results);
  }, [data]);

  return {
    // State
    algorithm,
    setAlgorithm,
    datasetType,
    setDatasetType,
    datasetSize,
    setDatasetSize,
    irisColumn,
    setIrisColumn,
    manualInput,
    setManualInput,
    speed,
    setSpeed,
    data,
    currentStep,
    isRunning,
    comparisons,
    swaps,
    time,
    stepCount,
    totalSteps,
    comparisonResults,

    // Actions
    start,
    stop,
    reset,
    compareAll,
  };
};
