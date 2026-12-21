import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { AlgorithmName, algorithms } from '@/lib/sortingAlgorithms';
import { ArrowUpRight, Trophy, Lightbulb } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const formatTime = (time: number) => {
  if (time < 0.0005) return '<0.001';
  return time < 1 ? time.toFixed(3) : time.toFixed(2);
};

export interface AlgorithmMetrics {
  time: number;
  comparisons: number;
  swaps: number;
}

interface PerformanceComparisonProps {
  results: Record<AlgorithmName, AlgorithmMetrics | null>;
  datasetSize: number;
  datasetType: string;
  onWorkspaceNavigate: () => void;
}

export const PerformanceComparison: React.FC<PerformanceComparisonProps> = ({
  results,
  datasetSize,
  datasetType,
  onWorkspaceNavigate,
}) => {
  const algorithmNames = Object.keys(algorithms) as AlgorithmName[];
  const colors = algorithmNames.map((name) => algorithms[name].color);
  const labels = algorithmNames.map((name) => algorithms[name].name);

  const hasData = Object.values(results).some((r) => r !== null);

  if (!hasData) {
    return (
      <div className="comparison-empty">
        <div className="comparison-empty-chart" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="comparison-empty-copy">
          <span className="comparison-empty-kicker">FIVE METHODS / ONE DATASET</span>
          <h3>Your comparison starts here.</h3>
          <p>Run each algorithm on the same input to see how their work and runtime differ.</p>
          <a className="comparison-empty-link" href="#workspace" onClick={onWorkspaceNavigate}>
            Set up a comparison <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  // Find best algorithm
  const validResults = Object.entries(results).filter(([, r]) => r !== null) as [AlgorithmName, AlgorithmMetrics][];
  const bestByTime = validResults.reduce((best, [name, metrics]) => 
    metrics.time < (results[best]?.time ?? Infinity) ? name : best
  , validResults[0][0]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#17261f',
        titleColor: '#f5f4ed',
        bodyColor: '#d8e1d8',
        padding: 11,
        cornerRadius: 9,
        displayColors: false,
        titleFont: { family: 'DM Sans', weight: '600' as const },
        bodyFont: { family: 'JetBrains Mono' },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(24, 49, 39, 0.08)',
        },
        border: { display: false },
        ticks: {
          color: '#78847d',
          font: { family: 'JetBrains Mono', size: 9 },
          padding: 8,
        },
      },
      x: {
        grid: {
          display: false,
        },
        border: { display: false },
        ticks: {
          color: '#68756d',
          font: { family: 'DM Sans', size: 10, weight: '600' as const },
          maxRotation: 0,
          minRotation: 0,
        },
      },
    },
  };

  const timeData = {
    labels,
    datasets: [
      {
        data: algorithmNames.map((name) => results[name]?.time || 0),
        backgroundColor: colors.map(c => c.replace('hsl(', 'hsla(').replace(')', ', 0.78)')),
        borderColor: colors,
        borderWidth: 1,
        borderRadius: 6,
        borderSkipped: false,
      },
    ],
  };

  const comparisonsData = {
    labels,
    datasets: [
      {
        data: algorithmNames.map((name) => results[name]?.comparisons || 0),
        backgroundColor: colors.map(c => c.replace('hsl(', 'hsla(').replace(')', ', 0.78)')),
        borderColor: colors,
        borderWidth: 1,
        borderRadius: 6,
        borderSkipped: false,
      },
    ],
  };

  const swapsData = {
    labels,
    datasets: [
      {
        data: algorithmNames.map((name) => results[name]?.swaps || 0),
        backgroundColor: colors.map(c => c.replace('hsl(', 'hsla(').replace(')', ', 0.78)')),
        borderColor: colors,
        borderWidth: 1,
        borderRadius: 6,
        borderSkipped: false,
      },
    ],
  };

  const getBestExplanation = () => {
    const algo = algorithms[bestByTime].name;
    const time = formatTime(results[bestByTime]?.time ?? 0);
    
    return `${algo} processed its visual trace in the shortest time (${time} ms). Browser load and input pattern can affect timings.`;
  };

  const datasetLabel: Record<string, string> = {
    random: 'random',
    sorted: 'already sorted',
    reverse: 'reverse sorted',
    iris: 'Iris',
    manual: 'custom',
  };

  return (
    <div className="space-y-6">
      {/* Best Algorithm Banner */}
      <div className="algo-card bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-xl bg-primary/10">
            <Trophy className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-bold text-lg flex items-center gap-2">
              Best Algorithm: {algorithms[bestByTime].name}
              <span
                className="w-3 h-3 rounded-full"
                style={{ background: algorithms[bestByTime].color }}
              />
            </h3>
            <p className="text-muted-foreground mt-1">
              Fastest trace on this {datasetLabel[datasetType] ?? datasetType} dataset / {datasetSize} elements
            </p>
            <div className="mt-3 flex items-start gap-2 text-sm">
              <Lightbulb className="w-4 h-4 text-accent mt-0.5 shrink-0" />
              <p>{getBestExplanation()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="algo-card">
          <h3 className="font-semibold mb-1 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary" />Trace pass
          </h3>
          <p className="text-xs text-muted-foreground mb-4">Time to process the visual steps</p>
          <div className="h-64">
            <Bar data={timeData} options={chartOptions} />
          </div>
        </div>

        <div className="algo-card">
          <h3 className="font-semibold mb-1 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-algo-bubble" />Comparisons
          </h3>
          <p className="text-xs text-muted-foreground mb-4">How often values were evaluated</p>
          <div className="h-64">
            <Bar data={comparisonsData} options={chartOptions} />
          </div>
        </div>

        <div className="algo-card">
          <h3 className="font-semibold mb-1 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-algo-quick" />Moves
          </h3>
          <p className="text-xs text-muted-foreground mb-4">Swaps and array placements</p>
          <div className="h-64">
            <Bar data={swapsData} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* Results Table */}
      <div className="algo-card overflow-hidden">
        <div className="flex items-center justify-between gap-4 px-5 pt-5">
          <div>
            <h3 className="font-semibold">Run breakdown</h3>
            <p className="mt-1 text-xs text-muted-foreground">A side-by-side look at every method</p>
          </div>
          <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
            {datasetSize} values
          </span>
        </div>
        <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50 text-[10px] uppercase tracking-wider text-muted-foreground">
              <th className="py-3 pl-5 text-left font-semibold">Algorithm</th>
              <th className="px-4 py-3 text-right font-semibold">Trace (ms)</th>
              <th className="px-4 py-3 text-right font-semibold">Comparisons</th>
              <th className="px-4 py-3 text-right font-semibold">Moves</th>
              <th className="py-3 pr-5 text-right font-semibold">Space</th>
            </tr>
          </thead>
          <tbody>
            {algorithmNames.map((name) => {
              const r = results[name];
              const isBest = name === bestByTime;
              const spaceComplexity = name === 'merge' ? 'O(n)' : name === 'quick' ? 'O(log n)' : 'O(1)';
              
              return (
                <tr
                  key={name}
                  className={`border-b border-border/50 transition-colors last:border-0 hover:bg-muted/40 ${isBest ? 'bg-primary/[0.04]' : ''}`}
                >
                  <td className="py-3 pl-5">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ background: algorithms[name].color }}
                      />
                      {algorithms[name].name}
                      {isBest && (
                        <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
                          Fastest
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-xs">
                    {r ? formatTime(r.time) : '-'}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-xs">
                    {r?.comparisons.toLocaleString() || '-'}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-xs">
                    {r?.swaps.toLocaleString() || '-'}
                  </td>
                  <td className="py-3 pr-5 text-right font-mono text-xs text-muted-foreground">
                    {spaceComplexity}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  );
};
