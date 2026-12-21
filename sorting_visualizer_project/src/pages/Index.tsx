import React from 'react';
import { VisualizationCanvas } from '@/components/VisualizationCanvas';
import { ControlPanel } from '@/components/ControlPanel';
import { MetricsDisplay } from '@/components/MetricsDisplay';
import { PerformanceComparison } from '@/components/PerformanceComparison';
import { AlgorithmSummary } from '@/components/AlgorithmSummary';
import { useSortingVisualization } from '@/hooks/useSortingVisualization';
import { algorithms, algorithmInfo } from '@/lib/sortingAlgorithms';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BarChart3, 
  BookOpen, 
  Sparkles,
  GraduationCap
} from 'lucide-react';

const Index = () => {
  const {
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
    start,
    stop,
    reset,
    compareAll,
  } = useSortingVisualization();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-primary/60">
              <Sparkles className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold gradient-text">
                Sorting Algorithm Visualizer
              </h1>
              <p className="text-sm text-muted-foreground hidden md:block">
                Animated Visualization and Performance Analysis Using Data Analytics
              </p>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground hidden sm:inline">
                Educational Tool
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Control Panel - Sidebar */}
          <div className="lg:col-span-1">
            <ControlPanel
              algorithm={algorithm}
              setAlgorithm={setAlgorithm}
              datasetType={datasetType}
              setDatasetType={setDatasetType}
              datasetSize={datasetSize}
              setDatasetSize={setDatasetSize}
              irisColumn={irisColumn}
              setIrisColumn={setIrisColumn}
              manualInput={manualInput}
              setManualInput={setManualInput}
              speed={speed}
              setSpeed={setSpeed}
              isRunning={isRunning}
              onStart={start}
              onStop={stop}
              onReset={reset}
              onCompareAll={compareAll}
            />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Algorithm Header & Dynamic Metadata Badges */}
            <div className="algo-card flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 border border-[#E5E7EB] bg-white rounded-lg shadow-sm">
              <div className="flex items-center gap-3">
                <div
                  className="w-4 h-4 rounded-full"
                  style={{ background: algorithms[algorithm].color }}
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-bold text-[#111827]">{algorithms[algorithm].name}</h2>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                    {algorithmInfo[algorithm].principle}
                  </p>
                </div>
              </div>

              {/* Dynamic Complexity Badges */}
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <div className="bg-slate-50 border border-slate-200 rounded px-2.5 py-1">
                  <span className="text-slate-400 mr-1.5 uppercase tracking-wider text-[10px] font-semibold">Best</span>
                  <span className="font-mono font-bold text-slate-700">{algorithmInfo[algorithm].bestTime}</span>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded px-2.5 py-1">
                  <span className="text-slate-400 mr-1.5 uppercase tracking-wider text-[10px] font-semibold">Avg</span>
                  <span className="font-mono font-bold text-slate-700">{algorithmInfo[algorithm].avgTime}</span>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded px-2.5 py-1">
                  <span className="text-slate-400 mr-1.5 uppercase tracking-wider text-[10px] font-semibold">Worst</span>
                  <span className="font-mono font-bold text-slate-700">{algorithmInfo[algorithm].worstTime}</span>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded px-2.5 py-1">
                  <span className="text-slate-400 mr-1.5 uppercase tracking-wider text-[10px] font-semibold">Space</span>
                  <span className="font-mono font-bold text-slate-700">{algorithmInfo[algorithm].space}</span>
                </div>
                <div className={`rounded px-2.5 py-1 border font-semibold text-[11px] ${
                  algorithmInfo[algorithm].stability === 'Stable'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-amber-50 text-amber-700 border-amber-200'
                }`}>
                  {algorithmInfo[algorithm].stability}
                </div>
              </div>
            </div>

            {/* Visualization Canvas */}
            <VisualizationCanvas
              data={data}
              step={currentStep}
              isRunning={isRunning}
              algorithmColor={algorithms[algorithm].color}
            />

            {/* Metrics Display */}
            <MetricsDisplay
              comparisons={comparisons}
              swaps={swaps}
              time={time}
              stepCount={stepCount}
              totalSteps={totalSteps}
              isRunning={isRunning}
            />

            {/* Tabs for Performance & Summary */}
            <Tabs defaultValue="performance" className="w-full">
              <TabsList className="grid w-full grid-cols-2 lg:w-96">
                <TabsTrigger value="performance" className="gap-2">
                  <BarChart3 className="w-4 h-4" />
                  Performance
                </TabsTrigger>
                <TabsTrigger value="summary" className="gap-2">
                  <BookOpen className="w-4 h-4" />
                  Algorithm Guide
                </TabsTrigger>
              </TabsList>

              <TabsContent value="performance" className="mt-6">
                <PerformanceComparison
                  results={comparisonResults}
                  datasetSize={datasetSize}
                  datasetType={datasetType}
                />
              </TabsContent>

              <TabsContent value="summary" className="mt-6">
                <AlgorithmSummary selectedAlgorithm={algorithm} />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-12 py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>
            Built for educational purposes • Sorting Algorithm Visualization & Performance Analysis
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
