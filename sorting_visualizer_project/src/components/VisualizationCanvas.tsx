import React, { useEffect, useRef, useMemo, useState } from 'react';
import { SortStep } from '@/lib/sortingAlgorithms';

interface VisualizationCanvasProps {
  data: number[];
  step: SortStep | null;
  isRunning: boolean;
  algorithmColor: string;
}

export const VisualizationCanvas: React.FC<VisualizationCanvasProps> = ({
  data,
  step,
  isRunning,
  algorithmColor,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [canvasSize, setCanvasSize] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const observer = new ResizeObserver(() => setCanvasSize((value) => value + 1));
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  const displayData = useMemo(() => {
    return step?.array || data;
  }, [step, data]);

  const comparing = useMemo(() => new Set(step?.comparing || []), [step]);
  const swapping = useMemo(() => new Set(step?.swapping || []), [step]);
  const sorted = useMemo(() => new Set(step?.sorted || []), [step]);
  const pivot = step?.pivot;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;
    const padding = 20;
    const chartLeft = padding + 34;
    const availableWidth = width - chartLeft - padding;
    
    const topReserved = 36;
    const bottomReserved = 48;
    const chartTop = padding + topReserved;
    const chartBottom = height - padding - bottomReserved;
    const chartHeight = chartBottom - chartTop;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);

    if (displayData.length === 0) {
      ctx.fillStyle = '#64748B';
      ctx.font = '500 14px "Inter", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('No data to display. Configure and run a sort algorithm.', width / 2, height / 2);
      return;
    }

    ctx.strokeStyle = '#E5E7EB';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(chartLeft, chartBottom);
    ctx.lineTo(width - padding, chartBottom);
    ctx.stroke();

    const maxValue = Math.max(...displayData, 1);
    ctx.fillStyle = '#64748B';
    ctx.font = '500 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let tick = 0; tick <= 4; tick++) {
      const y = chartTop + (chartHeight / 4) * tick;
      ctx.strokeStyle = '#E5E7EB';
      ctx.beginPath();
      ctx.moveTo(chartLeft, y);
      ctx.lineTo(width - padding, y);
      ctx.stroke();
      const tickValue = maxValue * (1 - tick / 4);
      const tickLabel = Number.isInteger(tickValue)
        ? tickValue.toString()
        : tickValue.toFixed(1);
      ctx.fillText(tickLabel, padding + 28, y);
    }

    const barWidth = Math.max(1, (availableWidth - displayData.length * 2) / displayData.length);
    const gap = Math.min(2, (availableWidth / displayData.length) * 0.1);

    displayData.forEach((value, index) => {
      const barHeight = Math.max(4, (value / maxValue) * chartHeight);
      const x = chartLeft + index * (barWidth + gap);
      const y = chartBottom - barHeight;

      let fillColor = '#2563EB';
      let isHighlighted = false;

      if (pivot !== undefined && index === pivot) {
        fillColor = '#6366F1';
        isHighlighted = true;
      } else if (swapping.has(index)) {
        fillColor = '#EF4444';
        isHighlighted = true;
      } else if (comparing.has(index)) {
        fillColor = '#F59E0B';
        isHighlighted = true;
      } else if (sorted.has(index)) {
        fillColor = '#10B981';
      } else {
        fillColor = algorithmColor && algorithmColor.startsWith('#') ? algorithmColor : '#2563EB';
      }

      if (isHighlighted) {
        ctx.shadowColor = fillColor + '40';
        ctx.shadowBlur = 6;
        ctx.shadowOffsetY = 2;
      } else {
        ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0;
      }

      ctx.fillStyle = fillColor;
      ctx.beginPath();
      const radius = Math.min(barWidth / 2, 3);
      ctx.moveTo(x, chartBottom);
      ctx.lineTo(x, y + radius);
      ctx.quadraticCurveTo(x, y, x + radius, y);
      ctx.lineTo(x + barWidth - radius, y);
      ctx.quadraticCurveTo(x + barWidth, y, x + barWidth, y + radius);
      ctx.lineTo(x + barWidth, chartBottom);
      ctx.closePath();
      ctx.fill();

      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;

      if (displayData.length <= 35) {
        const bubbleWidth = Math.max(22, barWidth * 0.9);
        const bubbleHeight = 18;
        const bubbleGap = 6;
        const bubbleX = x + (barWidth - bubbleWidth) / 2;
        let bubbleY = y - bubbleHeight - bubbleGap;
        if (bubbleY < padding) {
          bubbleY = y + bubbleGap;
        }

        if (bubbleY + bubbleHeight <= chartBottom) {
          ctx.fillStyle = isHighlighted ? fillColor : '#111827';
          ctx.beginPath();
          if (ctx.roundRect) {
            ctx.roundRect(bubbleX, bubbleY, bubbleWidth, bubbleHeight, 4);
          } else {
            ctx.rect(bubbleX, bubbleY, bubbleWidth, bubbleHeight);
          }
          ctx.fill();

          ctx.fillStyle = '#FFFFFF';
          ctx.font = '600 10px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(value.toString(), bubbleX + bubbleWidth / 2, bubbleY + bubbleHeight / 2);
        }
      }
    });
  }, [displayData, comparing, swapping, sorted, pivot, algorithmColor, canvasSize]);

  return (
    <div className="space-y-3">
      {/* Legend Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-600">
        <span className="font-semibold text-slate-700">Color Legend:</span>
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-[#2563EB]" />
            <span>Default</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-[#F59E0B]" />
            <span>Comparing</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-[#EF4444]" />
            <span>Swapping / Overwrite</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-[#6366F1]" />
            <span>Pivot</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-[#10B981]" />
            <span>Sorted</span>
          </div>
        </div>
      </div>

      <div className="visualization-canvas relative bg-white border border-[#E5E7EB] rounded-lg shadow-sm overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full h-full"
          style={{ display: 'block' }}
        />
        {isRunning && step && (
          <div className="absolute bottom-3 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-md px-3.5 py-2 border border-[#E5E7EB] shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-2 overflow-hidden">
              <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-pulse shrink-0" />
              <p className="text-xs font-mono tabular-nums text-[#111827] truncate">
                {step.message}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

