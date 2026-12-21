import React from 'react';
import { ArrowLeftRight, GitCompare, Timer, Waypoints } from 'lucide-react';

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
  isRunning,
}) => {
  const progress = totalSteps > 0 ? Math.min((stepCount / totalSteps) * 100, 100) : 0;

  return (
    <section className="metrics-grid" aria-label="Live run metrics">
      <article className="metric-card">
        <div className="metric-icon metric-icon-comparisons"><GitCompare aria-hidden="true" /></div>
        <div className="metric-copy">
          <span className="metric-label">Comparisons</span>
          <strong className="metric-value">{comparisons.toLocaleString()}</strong>
        </div>
      </article>

      <article className="metric-card">
        <div className="metric-icon metric-icon-swaps"><ArrowLeftRight aria-hidden="true" /></div>
        <div className="metric-copy">
          <span className="metric-label">Moves</span>
          <strong className="metric-value">{swaps.toLocaleString()}</strong>
        </div>
      </article>

      <article className="metric-card">
        <div className="metric-icon metric-icon-time"><Timer aria-hidden="true" /></div>
        <div className="metric-copy">
          <span className="metric-label">Elapsed time</span>
          <strong className="metric-value">{time.toFixed(1)}<small>ms</small></strong>
        </div>
      </article>

      <article className="metric-card metric-card-progress">
        <div className="metric-icon metric-icon-steps"><Waypoints aria-hidden="true" /></div>
        <div className="metric-copy">
          <span className="metric-label">{isRunning ? 'Current step' : 'Steps'}</span>
          <strong className="metric-value">
            {stepCount.toLocaleString()}
            <small>{totalSteps > 0 ? ` / ${totalSteps.toLocaleString()}` : ' total'}</small>
          </strong>
          <span
            className="metric-progress-track"
            role="progressbar"
            aria-label="Sorting progress"
            aria-valuemin={0}
            aria-valuemax={totalSteps || 1}
            aria-valuenow={stepCount}
          >
            <span className="metric-progress-fill" style={{ width: `${progress}%` }} />
          </span>
        </div>
      </article>
    </section>
  );
};
