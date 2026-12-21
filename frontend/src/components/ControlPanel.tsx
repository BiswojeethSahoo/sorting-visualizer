import React from 'react';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Play, Square, RotateCcw, Zap, SlidersHorizontal } from 'lucide-react';
import { AlgorithmName, algorithms } from '@/lib/sortingAlgorithms';
import { DatasetType, IrisColumn, irisColumnLabels, irisData, parseManualInput } from '@/lib/datasets';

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
  hasData: boolean;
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
  hasData,
  isRunning,
  onStart,
  onStop,
  onReset,
  onCompareAll,
}) => {
  const maxDatasetSize = datasetType === 'iris' ? irisData[irisColumn].length : 200;
  const invalidManualValues = parseManualInput(manualInput).invalidCount;

  return (
    <div className="control-panel">
      <div className="control-panel-heading">
        <span className="control-panel-icon"><SlidersHorizontal aria-hidden="true" /></span>
        <div>
          <h2>Set up a run</h2>
          <p>Choose your inputs</p>
        </div>
        <span className={`panel-status${isRunning ? ' is-running' : ''}`}>
          {isRunning ? 'Running' : 'Ready'}
        </span>
      </div>

      {/* Algorithm Selection */}
      <div className="control-group">
        <Label className="control-label">Sorting algorithm</Label>
        <Select value={algorithm} onValueChange={(v) => setAlgorithm(v as AlgorithmName)} disabled={isRunning}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(algorithms).map(([key, { name, color }]) => (
              <SelectItem key={key} value={key}>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ background: color }} />
                  {name}
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Dataset Type */}
      <div className="control-group">
        <Label className="control-label">Data pattern</Label>
        <Select value={datasetType} onValueChange={(v) => setDatasetType(v as DatasetType)} disabled={isRunning}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="random">Random</SelectItem>
            <SelectItem value="sorted">Already Sorted</SelectItem>
            <SelectItem value="reverse">Reverse Sorted</SelectItem>
            <SelectItem value="iris">Iris Dataset</SelectItem>
            <SelectItem value="manual">Manual Input</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Dataset Size (for non-manual) */}
      {datasetType !== 'manual' && (
        <div className="control-group">
          <div className="control-label-row">
            <Label className="control-label">Dataset size</Label>
            <span className="control-value">{datasetSize} items</span>
          </div>
          <Slider
            value={[datasetSize]}
            onValueChange={(v) => setDatasetSize(v[0])}
            min={2}
            max={maxDatasetSize}
            step={1}
            className="w-full"
            disabled={isRunning}
          />
          <p className="control-helper">
            Smaller arrays make each comparison easier to follow.
          </p>
        </div>
      )}

      {/* Iris Column Selection */}
      {datasetType === 'iris' && (
        <div className="control-group">
          <Label className="control-label">Iris feature</Label>
          <Select value={irisColumn} onValueChange={(v) => setIrisColumn(v as IrisColumn)} disabled={isRunning}>
            <SelectTrigger className="w-full">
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
        <div className="control-group">
          <Label className="control-label">Your numbers</Label>
          <Textarea
            value={manualInput}
            onChange={(e) => setManualInput(e.target.value)}
            disabled={isRunning}
            placeholder="e.g., 42, 17, 89, 3, 56, 28"
            className="min-h-[80px] font-mono"
            aria-label="Enter numbers between 1 and 100"
          />
          <p className="control-helper">
            {invalidManualValues > 0
              ? `${invalidManualValues} invalid ${invalidManualValues === 1 ? 'value' : 'values'} will be skipped. Use whole numbers from 1 to 100.`
              : hasData
                ? 'Separate whole numbers with commas or spaces (1-100).'
                : 'Add at least one whole number from 1 to 100 to start.'}
          </p>
        </div>
      )}

      {/* Animation Speed */}
      <div className="control-group">
        <div className="control-label-row">
          <Label className="control-label">Playback speed</Label>
          <span className="control-value">
            {speed < 200 ? 'Slow' : speed < 400 ? 'Steady' : speed < 600 ? 'Quick' : 'Fast'}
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
        <p className="control-helper">
          Adjust the pace to match how closely you want to inspect each step.
        </p>
      </div>

      {/* Control Buttons */}
      <div className="control-actions">
        {!isRunning ? (
          <Button onClick={onStart} className="primary-action" disabled={!hasData}>
            <Play className="w-4 h-4" />
            Start visualization
          </Button>
        ) : (
          <Button onClick={onStop} variant="destructive" className="primary-action">
            <Square className="w-4 h-4" />
            Stop
          </Button>
        )}
        <Button onClick={onReset} variant="outline" className="reset-action" aria-label="Reset visualization">
          <RotateCcw className="w-4 h-4" />
        </Button>
        <Button onClick={onCompareAll} variant="secondary" className="compare-action" disabled={isRunning || !hasData}>
          <Zap className="w-4 h-4" />
          Compare all algorithms
        </Button>
      </div>
    </div>
  );
};
