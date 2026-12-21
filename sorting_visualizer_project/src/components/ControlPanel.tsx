import React from 'react';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Play, Square, RotateCcw, Zap, Sliders } from 'lucide-react';
import { AlgorithmName, algorithms } from '@/lib/sortingAlgorithms';
import { DatasetType, IrisColumn, irisColumnLabels } from '@/lib/datasets';

interface ControlPanelProps {
  algorithm: AlgorithmName;
  setAlgorithm: (algo: AlgorithmName) => void;
  datasetType: DatasetType;
  setDatasetType: (type: DatasetType) => void;
  datasetSize: number;
  setDatasetSize: (size: number) => void;
  irisColumn: IrisColumn;
  setIrisColumn: (col: IrisColumn) => void;
  manualInput: string;
  setManualInput: (input: string) => void;
  speed: number;
  setSpeed: (speed: number) => void;
  isRunning: boolean;
  onStart: () => void;
  onStop: () => void;
  onReset: () => void;
  onCompareAll: () => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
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
  isRunning,
  onStart,
  onStop,
  onReset,
  onCompareAll,
}) => {
  return (
    <div className="algo-card space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-[#E5E7EB]">
        <h2 className="text-base font-semibold text-[#111827] flex items-center gap-2">
          <Sliders className="w-4 h-4 text-[#2563EB]" />
          Control Panel
        </h2>
        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 bg-[#F8F9FA] px-2 py-0.5 rounded border border-[#E5E7EB]">
          Config
        </span>
      </div>

      {/* Algorithm Selection */}
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
          Sorting Algorithm
        </Label>
        <Select value={algorithm} onValueChange={(v) => setAlgorithm(v as AlgorithmName)} disabled={isRunning}>
          <SelectTrigger className="w-full bg-white border-[#E5E7EB] text-[#111827] focus:ring-[#2563EB]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(algorithms).map(([key, { name }]) => (
              <SelectItem key={key} value={key}>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#2563EB]" />
                  <span className="font-medium text-[#111827]">{name}</span>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Dataset Type */}
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
          Dataset Type & Presets
        </Label>
        <Select value={datasetType} onValueChange={(v) => setDatasetType(v as DatasetType)} disabled={isRunning}>
          <SelectTrigger className="w-full bg-white border-[#E5E7EB] text-[#111827] focus:ring-[#2563EB]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="random">Random (Standard)</SelectItem>
            <SelectItem value="sorted">Already Sorted (Best Case)</SelectItem>
            <SelectItem value="nearly_sorted">Nearly Sorted (O(n) Case)</SelectItem>
            <SelectItem value="reverse">Reverse Sorted (Worst Case)</SelectItem>
            <SelectItem value="few_unique">Few Unique Values (Duplicates)</SelectItem>
            <SelectItem value="iris">Iris Dataset (Real-World)</SelectItem>
            <SelectItem value="manual">Manual Input</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Dataset Size (for non-manual) */}
      {datasetType !== 'manual' && (
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <Label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
              Dataset Size
            </Label>
            <span className="text-xs font-mono tabular-nums font-semibold bg-[#F8F9FA] text-[#111827] px-2 py-0.5 rounded border border-[#E5E7EB]">
              {datasetSize} elements
            </span>
          </div>
          <Slider
            value={[datasetSize]}
            onValueChange={(v) => setDatasetSize(v[0])}
            min={2}
            max={200}
            step={10}
            className="w-full"
            disabled={isRunning}
          />
          <p className="text-[11px] text-slate-500">
            Smaller sizes recommended for slower animations (10-50)
          </p>
        </div>
      )}

      {/* Iris Column Selection */}
      {datasetType === 'iris' && (
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
            Iris Feature
          </Label>
          <Select value={irisColumn} onValueChange={(v) => setIrisColumn(v as IrisColumn)} disabled={isRunning}>
            <SelectTrigger className="w-full bg-white border-[#E5E7EB] text-[#111827] focus:ring-[#2563EB]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(irisColumnLabels).map(([key, label]) => (
                <SelectItem key={key} value={key}>{label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      {/* Manual Input */}
      {datasetType === 'manual' && (
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
            Enter Numbers (1-100)
          </Label>
          <Textarea
            value={manualInput}
            onChange={(e) => setManualInput(e.target.value)}
            disabled={isRunning}
            placeholder="e.g., 42, 17, 89, 3, 56, 28"
            className="min-h-[80px] font-mono tabular-nums bg-white border-[#E5E7EB] text-[#111827] focus:ring-[#2563EB]"
          />
          <p className="text-[11px] text-slate-500">
            Separate numbers with commas or spaces
          </p>
        </div>
      )}

      {/* Animation Speed */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <Label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
            Delay Speed
          </Label>
          <span className="text-xs font-mono tabular-nums font-semibold bg-[#F8F9FA] text-[#111827] px-2 py-0.5 rounded border border-[#E5E7EB]">
            {speed} ms
          </span>
        </div>
        <Slider
          value={[speed]}
          onValueChange={(v) => setSpeed(v[0])}
          min={50}
          max={800}
          step={50}
          className="w-full"
          disabled={isRunning}
        />
        <p className="text-[11px] text-slate-500">
          Lower delay = faster execution
        </p>
      </div>

      {/* Control Buttons */}
      <div className="grid grid-cols-2 gap-2.5 pt-2">
        {!isRunning ? (
          <Button
            onClick={onStart}
            className="col-span-2 gap-2 bg-[#2563EB] hover:bg-[#1d4ed8] text-white font-medium shadow-sm h-10"
          >
            <Play className="w-4 h-4 fill-current" />
            Start Visualization
          </Button>
        ) : (
          <Button
            onClick={onStop}
            variant="destructive"
            className="col-span-2 gap-2 font-medium shadow-sm h-10"
          >
            <Square className="w-4 h-4 fill-current" />
            Stop Execution
          </Button>
        )}
        <Button
          onClick={onReset}
          variant="outline"
          className="gap-2 border-[#E5E7EB] bg-white hover:bg-[#F8F9FA] text-[#111827] font-medium h-9"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </Button>
        <Button
          onClick={onCompareAll}
          variant="outline"
          className="gap-2 border-[#E5E7EB] bg-white hover:bg-[#F8F9FA] text-[#2563EB] font-medium h-9"
          disabled={isRunning}
        >
          <Zap className="w-3.5 h-3.5" />
          Compare All
        </Button>
      </div>
    </div>
  );
};
