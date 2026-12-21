import React from 'react';
import { Timer, ArrowUpDown, GitCompare, Database } from 'lucide-react';

interface MetricsDisplayProps {
  comparisons: number;
  swaps: number;
  time: number;
  stepCount: number;
  totalSteps: number;
  isRunning: boolean;
}

export const MetricsDisplay: React.FC<MetricsDisplayProps> = ({
  comparisons,
  swaps,
  time,
  stepCount,
  totalSteps,
}) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {/* Comparisons */}
      <div className="algo-card flex items-center gap-3.5 border border-[#E5E7EB] bg-white p-4 rounded-lg shadow-sm">
        <div className="p-2.5 rounded-md bg-[#2563EB]/10 text-[#2563EB] shrink-0">
          <GitCompare className="w-4 h-4" />
        </div>
        <div className="min-w-0">
          <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Comparisons</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-[#111827] truncate">
            {comparisons.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Swaps */}
      <div className="algo-card flex items-center gap-3.5 border border-[#E5E7EB] bg-white p-4 rounded-lg shadow-sm">
        <div className="p-2.5 rounded-md bg-[#2563EB]/10 text-[#2563EB] shrink-0">
          <ArrowUpDown className="w-4 h-4" />
        </div>
        <div className="min-w-0">
          <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Swaps</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-[#111827] truncate">
            {swaps.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Time */}
      <div className="algo-card flex items-center gap-3.5 border border-[#E5E7EB] bg-white p-4 rounded-lg shadow-sm">
        <div className="p-2.5 rounded-md bg-[#2563EB]/10 text-[#2563EB] shrink-0">
          <Timer className="w-4 h-4" />
        </div>
        <div className="min-w-0">
          <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Time (ms)</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-[#111827] truncate">
            {time.toFixed(1)}
          </p>
        </div>
      </div>

      {/* Steps */}
      <div className="algo-card flex items-center gap-3.5 border border-[#E5E7EB] bg-white p-4 rounded-lg shadow-sm">
        <div className="p-2.5 rounded-md bg-[#2563EB]/10 text-[#2563EB] shrink-0">
          <Database className="w-4 h-4" />
        </div>
        <div className="min-w-0">
          <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Steps</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-[#111827] truncate">
            {stepCount.toLocaleString()}
            {totalSteps > 0 && (
              <span className="text-xs text-slate-400 font-normal ml-1">
                / {totalSteps.toLocaleString()}
              </span>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

