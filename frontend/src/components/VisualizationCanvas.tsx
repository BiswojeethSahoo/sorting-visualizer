import React, { useEffect, useRef, useMemo, useState } from 'react';
import { SortStep } from '@/lib/sortingAlgorithms';

interface VisualizationCanvasProps {
  data: number[];
  step: SortStep | null;
  isRunning: boolean;
}

export const VisualizationCanvas: React.FC<VisualizationCanvasProps> = ({
  data,
  step,
  isRunning,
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

    // Set canvas size
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;
    const padding = 28;
    const chartLeft = padding + 22;
    const availableWidth = width - chartLeft - padding;
    const topReserved = 34;
    const bottomReserved = 18;
    const chartTop = padding + topReserved;
    const chartBottom = height - padding - bottomReserved;
    const chartHeight = chartBottom - chartTop;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    if (displayData.length === 0) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.58)';
      ctx.font = '13px DM Sans, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Add a few values to bring the canvas to life.', width / 2, height / 2);
      return;
    }

    const maxValue = Math.max(...displayData, 1);
    const gap = Math.min(3, availableWidth / displayData.length * 0.16);
    const barWidth = Math.max(1, (availableWidth - gap * (displayData.length - 1)) / displayData.length);

    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
    ctx.font = '10px DM Sans, sans-serif';
    ctx.textAlign = 'right';
    for (let tick = 0; tick <= 4; tick++) {
      const y = chartTop + (chartHeight / 4) * tick;
      ctx.beginPath();
      ctx.moveTo(chartLeft, y);
      ctx.lineTo(width - padding, y);
      ctx.stroke();
      const tickValue = maxValue * (1 - tick / 4);
      const tickLabel = Number.isInteger(tickValue)
        ? tickValue.toString()
        : tickValue.toFixed(1);
      ctx.fillText(tickLabel, chartLeft - 7, y + 3);
    }
    ctx.restore();

    displayData.forEach((value, index) => {
      const barHeight = (value/maxValue)*chartHeight;
      const x = chartLeft + index * (barWidth + gap);
      const y = chartBottom-barHeight;

      // Determine bar color
      let fillColor: string;
      let glowColor: string | null = null;

      if (pivot !== undefined && index === pivot) {
        fillColor = 'hsl(257, 59%, 69%)';
        glowColor = 'hsla(257, 59%, 69%, 0.5)';
      } else if (swapping.has(index)) {
        fillColor = 'hsl(9, 77%, 67%)';
        glowColor = 'hsla(9, 77%, 67%, 0.5)';
      } else if (comparing.has(index)) {
        fillColor = 'hsl(43, 90%, 64%)';
        glowColor = 'hsla(43, 90%, 64%, 0.5)';
      } else if (sorted.has(index)) {
        fillColor = 'hsl(150, 47%, 56%)';
      } else {
        fillColor = 'hsl(160, 37%, 67%)';
      }

      // Draw glow effect
      if (glowColor) {
        ctx.shadowColor = glowColor;
        ctx.shadowBlur = 15;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
      } else {
        ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0;
      }

      // Draw each bar with a restrained rounded cap.
      ctx.fillStyle = fillColor;
      ctx.beginPath();
      const radius = Math.min(barWidth / 2, 4);
      ctx.moveTo(x, y + barHeight);
      ctx.lineTo(x, y + radius);
      ctx.quadraticCurveTo(x, y, x + radius, y);
      ctx.lineTo(x + barWidth - radius, y);
      ctx.quadraticCurveTo(x + barWidth, y, x + barWidth, y + radius);
      ctx.lineTo(x + barWidth, y + barHeight);
      ctx.closePath();
      ctx.fill();

      if (displayData.length <= 35 && barWidth >= 22) {
        const bubbleWidth = Math.max(26, barWidth * 0.85);
        const bubbleHeight = 20;
        let bubbleY = y - bubbleHeight - 8;
        if (bubbleY < padding) {
          bubbleY = y + 5;
        }
        const bubbleX = x + (barWidth - bubbleWidth) / 2;

        ctx.fillStyle = fillColor;
        ctx.beginPath();
        ctx.roundRect(bubbleX, bubbleY, bubbleWidth, bubbleHeight, 10);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(x + barWidth / 2 - 4, bubbleY + bubbleHeight);
        ctx.lineTo(x + barWidth / 2 + 4, bubbleY + bubbleHeight);
        ctx.lineTo(x + barWidth / 2, bubbleY + bubbleHeight + 5);
        ctx.fill();

        ctx.fillStyle = '#fff';
        ctx.font = '600 10px DM Sans, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(value.toString(), x + barWidth / 2, bubbleY + 13.5);
      }

      // Reset shadow
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
    });
  }, [displayData, comparing, swapping, sorted, pivot, canvasSize]);

  return (
    <div className="visualization-canvas relative">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ display: 'block' }}
        role="img"
        aria-label="Animated bar chart showing the current sorting order"
      />
      {isRunning && step && (
        <div className="absolute bottom-4 left-4 right-4 bg-card/90 backdrop-blur-sm rounded-lg px-4 py-2 border border-border">
          <p className="text-sm font-mono text-muted-foreground truncate">
            {step.message}
          </p>
        </div>
      )}
    </div>
  );
};
