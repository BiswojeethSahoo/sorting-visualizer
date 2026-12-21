import { lazy, Suspense, useState } from 'react';
import { AlgorithmSummary } from '@/components/AlgorithmSummary';
import { ControlPanel } from '@/components/ControlPanel';
import { MetricsDisplay } from '@/components/MetricsDisplay';
import { VisualizationCanvas } from '@/components/VisualizationCanvas';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useSortingVisualization } from '@/hooks/useSortingVisualization';
import { DatasetType, irisData } from '@/lib/datasets';
import { algorithmInfo, algorithms } from '@/lib/sortingAlgorithms';
import { BarChart3, BookOpen, GraduationCap, MoveUpRight, Sparkles } from 'lucide-react';

const PerformanceComparison = lazy(() =>
  import('@/components/PerformanceComparison').then(({ PerformanceComparison: Component }) => ({
    default: Component,
  }))
);

const Index = () => {
  const [activeTab, setActiveTab] = useState('performance');
  const [activeNav, setActiveNav] = useState('workspace');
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

  const info = algorithmInfo[algorithm];

  const updateDatasetType = (type: DatasetType) => {
    if (type === 'iris' && datasetSize > irisData[irisColumn].length) {
      setDatasetSize(irisData[irisColumn].length);
    }
    setDatasetType(type);
  };

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="site-header-inner">
          <a className="brand" href="#top" aria-label="Sorting Visualizer home">
            <span className="brand-mark"><BarChart3 aria-hidden="true" /></span>
            <span className="brand-name">Sorting <span>Visualizer</span></span>
          </a>

          <nav className="primary-nav" aria-label="Main navigation">
            <a
              className={`nav-item${activeNav === 'workspace' ? ' is-active' : ''}`}
              href="#workspace"
              onClick={() => setActiveNav('workspace')}
            >
              Workspace
            </a>
            <a
              className={`nav-item${activeNav === 'performance' ? ' is-active' : ''}`}
              href="#insights"
              onClick={() => {
                setActiveNav('performance');
                setActiveTab('performance');
              }}
            >
              Performance
            </a>
            <a
              className={`nav-item${activeNav === 'guide' ? ' is-active' : ''}`}
              href="#insights"
              onClick={() => {
                setActiveNav('guide');
                setActiveTab('guide');
              }}
            >
              Field guide
            </a>
          </nav>

          <div className="header-note">
            <span className="header-note-icon"><GraduationCap aria-hidden="true" /></span>
            <span>Made for curious minds</span>
          </div>
        </div>
      </header>

      <main id="top" className="page-content">
        <section className="intro-section" aria-labelledby="page-title">
          <div className="intro-copy">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              INTERACTIVE LEARNING STUDIO
              <span className="eyebrow-divider">/</span>
              SORTING, DECODED
            </div>
            <h1 id="page-title">Algorithms,<br /><span>in motion.</span></h1>
            <p className="intro-description">
              A hands-on space to see how data finds its order. Choose a method, press play,
              and follow every decision as it happens.
            </p>
          </div>
          <div className="intro-aside" aria-label="Five algorithms to explore">
            <div className="intro-aside-mark"><Sparkles aria-hidden="true" /></div>
            <div>
              <span className="intro-aside-number">05</span>
              <span className="intro-aside-label">ways to sort</span>
            </div>
            <MoveUpRight className="intro-aside-arrow" aria-hidden="true" />
          </div>
        </section>

        <section id="workspace" className="workspace-grid" aria-label="Sorting workspace">
          <aside className="controls-column">
            <ControlPanel
              algorithm={algorithm}
              setAlgorithm={setAlgorithm}
              datasetType={datasetType}
              setDatasetType={updateDatasetType}
              datasetSize={datasetSize}
              setDatasetSize={setDatasetSize}
              irisColumn={irisColumn}
              setIrisColumn={setIrisColumn}
              manualInput={manualInput}
              setManualInput={setManualInput}
              speed={speed}
              setSpeed={setSpeed}
              hasData={data.length > 0}
              isRunning={isRunning}
              onStart={start}
              onStop={stop}
              onReset={reset}
              onCompareAll={compareAll}
            />
            <div className="learning-note">
              <div className="learning-note-icon"><BookOpen aria-hidden="true" /></div>
              <div>
                <p className="learning-note-title">Learn by watching</p>
                <p className="learning-note-copy">Slow it down to catch every comparison and swap.</p>
              </div>
            </div>
          </aside>

          <div className="workspace-main">
            <section className="algorithm-overview" aria-label={`${algorithms[algorithm].name} overview`}>
              <div className="algorithm-overview-main">
                <span
                  className="algorithm-color-mark"
                  style={{ backgroundColor: algorithms[algorithm].color }}
                />
                <div className="algorithm-overview-copy">
                  <div className="algorithm-kicker">CURRENT ALGORITHM</div>
                  <h2>{algorithms[algorithm].name}</h2>
                  <p>{info.principle}</p>
                </div>
              </div>
              <div className="complexity-list" aria-label="Algorithm complexity">
                <div className="complexity-item">
                  <span>Best</span><strong>{info.bestTime}</strong>
                </div>
                <div className="complexity-item">
                  <span>Average</span><strong>{info.avgTime}</strong>
                </div>
                <div className="complexity-item">
                  <span>Worst</span><strong>{info.worstTime}</strong>
                </div>
                <div className="complexity-item">
                  <span>Space</span><strong>{info.space}</strong>
                </div>
              </div>
            </section>

            <section className="visualization-panel" aria-labelledby="visualization-title">
              <div className="visualization-heading">
                <div>
                  <div className="section-eyebrow"><span className="live-dot" /> LIVE VISUALIZATION</div>
                  <h2 id="visualization-title">The sorting floor</h2>
                </div>
                <span className="data-count">
                  <span className="data-count-value">{data.length.toString().padStart(2, '0')}</span>
                  values
                </span>
              </div>
              <VisualizationCanvas
                data={data}
                step={currentStep}
                isRunning={isRunning}
              />
              <div className="visualization-footer">
                <div className="chart-legend" aria-label="Visualization legend">
                  <span><i className="legend-swatch swatch-default" />Unsorted</span>
                  <span><i className="legend-swatch swatch-compare" />Comparing</span>
                  <span><i className="legend-swatch swatch-swap" />Moving</span>
                  <span><i className="legend-swatch swatch-sorted" />Sorted</span>
                </div>
                <span className="visualization-caption">
                  {isRunning ? 'Follow each move in real time' : "Press play when you're ready"}
                </span>
              </div>
            </section>

            <MetricsDisplay
              comparisons={comparisons}
              swaps={swaps}
              time={time}
              stepCount={stepCount}
              totalSteps={totalSteps}
              isRunning={isRunning}
            />

            <section id="insights" className="insights-section" aria-label="Algorithm insights">
              <Tabs
                value={activeTab}
                onValueChange={(tab) => {
                  setActiveTab(tab);
                  setActiveNav(tab);
                }}
                className="w-full"
              >
                <div className="insights-heading">
                  <div>
                    <div className="section-eyebrow">GO A LITTLE DEEPER</div>
                    <h2>Explore the details</h2>
                  </div>
                  <TabsList className="insights-tabs">
                    <TabsTrigger value="performance" className="insights-tab">
                      <BarChart3 aria-hidden="true" />
                      Performance
                    </TabsTrigger>
                    <TabsTrigger value="guide" className="insights-tab">
                      <BookOpen aria-hidden="true" />
                      Field guide
                    </TabsTrigger>
                  </TabsList>
                </div>

                <TabsContent value="performance" className="insights-content">
                  <Suspense fallback={<div className="insights-loading" role="status">Preparing performance analysis...</div>}>
                    <PerformanceComparison
                      results={comparisonResults}
                      datasetSize={data.length}
                      datasetType={datasetType}
                      onWorkspaceNavigate={() => setActiveNav('workspace')}
                    />
                  </Suspense>
                </TabsContent>

                <TabsContent value="guide" className="insights-content">
                  <AlgorithmSummary selectedAlgorithm={algorithm} />
                </TabsContent>
              </Tabs>
            </section>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="#top">Sorting <span>Visualizer</span></a>
        <p>Made for learning. Built to make algorithms click.</p>
        <span className="footer-edition">ALGORITHM EXPLORER / LEARNING EDITION</span>
      </footer>
    </div>
  );
};

export default Index;
