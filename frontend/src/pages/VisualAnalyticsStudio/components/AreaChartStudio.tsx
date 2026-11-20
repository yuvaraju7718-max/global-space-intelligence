import React, { useState, useMemo } from 'react';
import { CleanedMissionRecord, StudioConfig } from '../../../types';

interface AreaChartStudioProps {
  missions: CleanedMissionRecord[];
  config: StudioConfig;
}

export const AreaChartStudio: React.FC<AreaChartStudioProps> = ({ missions, config }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mode, setMode] = useState<'annual' | 'cumulative'>('annual');

  const { years, annualCounts, cumulativeCounts, maxVal } = useMemo(() => {
    if (missions.length === 0) {
      return { years: [], annualCounts: [], cumulativeCounts: [], maxVal: 10 };
    }

    const minYr = Math.min(...missions.map(m => m.year));
    const maxYr = Math.max(...missions.map(m => m.year));
    const yrs: number[] = [];
    for (let y = minYr; y <= maxYr; y++) yrs.push(y);

    const counts = new Array(yrs.length).fill(0);
    const yrMap = new Map<number, number>();
    yrs.forEach((y, i) => yrMap.set(y, i));

    missions.forEach(m => {
      const idx = yrMap.get(m.year);
      if (idx !== undefined) counts[idx]++;
    });

    const cum: number[] = [];
    let running = 0;
    counts.forEach(c => {
      running += c;
      cum.push(running);
    });

    const peak = mode === 'cumulative' ? Math.max(...cum) : Math.max(...counts);

    return {
      years: yrs,
      annualCounts: counts,
      cumulativeCounts: cum,
      maxVal: peak > 0 ? peak * 1.15 : 10
    };
  }, [missions, mode]);

  const width = 850;
  const height = 400;
  const padding = { top: 30, right: 30, bottom: 50, left: 65 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const activeData = mode === 'cumulative' ? cumulativeCounts : annualCounts;

  const getX = (index: number) => {
    if (years.length <= 1) return padding.left + chartW / 2;
    return padding.left + (index / (years.length - 1)) * chartW;
  };

  const getY = (val: number) => {
    return padding.top + chartH - (val / (maxVal || 1)) * chartH;
  };

  if (missions.length === 0) {
    return (
      <div className="h-[400px] flex items-center justify-center font-mono text-xs text-[#8798B3]">
        No missions match the current filter selection.
      </div>
    );
  }

  // Generate SVG polygon for filled area
  const points = activeData.map((val, idx) => `${getX(idx).toFixed(1)},${getY(val).toFixed(1)}`).join(' ');
  const areaPoints = [
    `${padding.left},${padding.top + chartH}`,
    points,
    `${width - padding.right},${padding.top + chartH}`
  ].join(' ');

  const yTicks = [0, 0.25, 0.5, 0.75, 1.0].map(pct => Math.round(pct * maxVal));
  const xStep = Math.max(1, Math.floor(years.length / 8));
  const xTicks = years.filter((_, i) => i % xStep === 0 || i === years.length - 1);

  return (
    <div className="space-y-4">
      {/* Area Mode Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMode('annual')}
            className={`px-3 py-1 rounded-lg border transition ${
              mode === 'annual'
                ? 'bg-[#39D5F2]/20 border-[#39D5F2] text-white font-bold'
                : 'bg-white/5 border-white/10 text-[#8798B3] hover:text-white'
            }`}
          >
            Annual Launch Volume
          </button>
          <button
            onClick={() => setMode('cumulative')}
            className={`px-3 py-1 rounded-lg border transition ${
              mode === 'cumulative'
                ? 'bg-[#39D5F2]/20 border-[#39D5F2] text-white font-bold'
                : 'bg-white/5 border-white/10 text-[#8798B3] hover:text-white'
            }`}
          >
            Cumulative Total Growth (S-Curve)
          </button>
        </div>
        <span className="text-[10px] text-[#8798B3]">
          {mode === 'cumulative' ? 'Cumulative Missions in Orbit' : 'Yearly Flight Operations'}
        </span>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto min-w-[700px] select-none">
          <defs>
            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#39D5F2" stopOpacity="0.45" />
              <stop offset="60%" stopColor="#10B981" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#0A1222" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {yTicks.map(val => {
            const y = getY(val);
            return (
              <g key={val}>
                <line 
                  x1={padding.left} 
                  y1={y} 
                  x2={width - padding.right} 
                  y2={y} 
                  stroke="rgba(255,255,255,0.07)" 
                  strokeDasharray="4 4" 
                />
                <text 
                  x={padding.left - 10} 
                  y={y + 4} 
                  fill="#8798B3" 
                  fontSize="10" 
                  fontFamily="monospace" 
                  textAnchor="end"
                >
                  {val.toLocaleString()}
                </text>
              </g>
            );
          })}

          {/* X Axis */}
          {xTicks.map(yr => {
            const idx = years.indexOf(yr);
            const x = getX(idx);
            return (
              <g key={yr}>
                <line 
                  x1={x} 
                  y1={height - padding.bottom} 
                  x2={x} 
                  y2={height - padding.bottom + 5} 
                  stroke="#8798B3" 
                />
                <text 
                  x={x} 
                  y={height - padding.bottom + 18} 
                  fill="#8798B3" 
                  fontSize="10" 
                  fontFamily="monospace" 
                  textAnchor="middle"
                >
                  {yr}
                </text>
              </g>
            );
          })}

          {/* Filled Area */}
          <polygon points={areaPoints} fill="url(#areaGradient)" />

          {/* Stroke Line */}
          <polyline
            points={points}
            fill="none"
            stroke="#39D5F2"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Interactive hover overlay columns */}
          {years.map((yr, idx) => {
            const x = getX(idx);
            const colW = chartW / years.length;
            return (
              <rect
                key={yr}
                x={x - colW / 2}
                y={padding.top}
                width={colW}
                height={chartH}
                fill="transparent"
                className="cursor-crosshair"
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
              />
            );
          })}

          {/* Hover Indicator */}
          {hoveredIndex !== null && (
            <g>
              <line
                x1={getX(hoveredIndex)}
                y1={padding.top}
                x2={getX(hoveredIndex)}
                y2={height - padding.bottom}
                stroke="#39D5F2"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <circle
                cx={getX(hoveredIndex)}
                cy={getY(activeData[hoveredIndex])}
                r="5"
                fill="#39D5F2"
                stroke="#0A1222"
                strokeWidth="2.5"
              />
            </g>
          )}
        </svg>

        {/* Hover Tooltip Overlay */}
        {hoveredIndex !== null && (
          <div 
            className="absolute z-20 pointer-events-none p-3 rounded-xl bg-[#0A1222]/95 border border-[#39D5F2]/40 shadow-xl font-mono text-xs space-y-1 transform -translate-x-1/2 -translate-y-full -top-2"
            style={{ 
              left: `${(getX(hoveredIndex) / width) * 100}%`,
              top: `${getY(activeData[hoveredIndex]) - 10}px`
            }}
          >
            <div className="font-bold text-[#39D5F2] border-b border-white/10 pb-1 flex justify-between gap-4">
              <span>YEAR {years[hoveredIndex]}</span>
              <span className="text-white">{annualCounts[hoveredIndex]} Launches</span>
            </div>
            <div className="flex justify-between gap-4 text-[#8798B3] text-[11px] pt-0.5">
              <span>Cumulative Launches:</span>
              <span className="text-white font-bold">{cumulativeCounts[hoveredIndex].toLocaleString()}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
