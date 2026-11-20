import React, { useState, useMemo } from 'react';
import { CleanedMissionRecord, StudioConfig } from '../../../types';

interface LineChartStudioProps {
  missions: CleanedMissionRecord[];
  config: StudioConfig;
}

export const LineChartStudio: React.FC<LineChartStudioProps> = ({ missions, config }) => {
  const [hoveredPoint, setHoveredPoint] = useState<any | null>(null);
  const [activeSeries, setActiveSeries] = useState<Record<string, boolean>>({
    Total: true,
    Success: true,
    Failure: true
  });

  // Calculate year cadence series
  const { years, seriesData, maxVal } = useMemo(() => {
    if (missions.length === 0) {
      return { years: [], seriesData: {}, maxVal: 10 };
    }

    const minYr = Math.min(...missions.map(m => m.year));
    const maxYr = Math.max(...missions.map(m => m.year));
    const yrs: number[] = [];
    for (let y = minYr; y <= maxYr; y++) {
      yrs.push(y);
    }

    const series: Record<string, number[]> = {
      Total: new Array(yrs.length).fill(0),
      Success: new Array(yrs.length).fill(0),
      Failure: new Array(yrs.length).fill(0)
    };

    const yrMap = new Map<number, number>();
    yrs.forEach((y, i) => yrMap.set(y, i));

    missions.forEach(m => {
      const idx = yrMap.get(m.year);
      if (idx !== undefined) {
        series.Total[idx]++;
        if (m.outcome === 'Success') series.Success[idx]++;
        else series.Failure[idx]++;
      }
    });

    let highest = 0;
    Object.entries(series).forEach(([name, data]) => {
      if (activeSeries[name]) {
        const peak = Math.max(...data);
        if (peak > highest) highest = peak;
      }
    });

    return {
      years: yrs,
      seriesData: series,
      maxVal: highest > 0 ? highest * 1.15 : 10
    };
  }, [missions, activeSeries]);

  const width = 850;
  const height = 400;
  const padding = { top: 30, right: 30, bottom: 50, left: 60 };

  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const getX = (index: number) => {
    if (years.length <= 1) return padding.left + chartW / 2;
    return padding.left + (index / (years.length - 1)) * chartW;
  };

  const getY = (val: number) => {
    return padding.top + chartH - (val / (maxVal || 1)) * chartH;
  };

  const seriesColors: Record<string, string> = {
    Total: '#39D5F2',
    Success: '#10B981',
    Failure: '#F43F5E'
  };

  const toggleSeries = (name: string) => {
    setActiveSeries(prev => ({
      ...prev,
      [name]: !prev[name]
    }));
  };

  if (missions.length === 0) {
    return (
      <div className="h-[400px] flex items-center justify-center font-mono text-xs text-[#8798B3]">
        No missions match the current filter selection.
      </div>
    );
  }

  // Ticks
  const yTicks = [0, 0.25, 0.5, 0.75, 1.0].map(pct => Math.round(pct * maxVal));
  const xStep = Math.max(1, Math.floor(years.length / 8));
  const xTicks = years.filter((_, i) => i % xStep === 0 || i === years.length - 1);

  return (
    <div className="space-y-4">
      {/* Series Legend & Toggle Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-3">
          {Object.keys(seriesData).map(name => (
            <button
              key={name}
              onClick={() => toggleSeries(name)}
              className={`flex items-center gap-2 px-3 py-1 rounded-lg border transition ${
                activeSeries[name]
                  ? 'bg-white/5 text-white border-white/20'
                  : 'opacity-40 border-transparent text-[#8798B3]'
              }`}
            >
              <span 
                className="w-2.5 h-2.5 rounded-full" 
                style={{ backgroundColor: seriesColors[name] }}
              />
              <span className="font-bold">{name}</span>
            </button>
          ))}
        </div>
        <span className="text-[10px] text-[#8798B3]">
          X: Launch Year (Epoch) | Y: Launch Count
        </span>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full overflow-x-auto">
        <svg 
          viewBox={`0 0 ${width} ${height}`} 
          className="w-full h-auto min-w-[700px] select-none"
        >
          <defs>
            <linearGradient id="totalGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#39D5F2" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#39D5F2" stopOpacity="0.0" />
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
                  {val}
                </text>
              </g>
            );
          })}

          {/* X Axis Ticks */}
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

          {/* Paths for each active series */}
          {Object.entries(seriesData).map(([name, data]) => {
            if (!activeSeries[name]) return null;
            const points = data.map((val, idx) => `${getX(idx).toFixed(1)},${getY(val).toFixed(1)}`).join(' ');

            return (
              <g key={name}>
                <polyline
                  points={points}
                  fill="none"
                  stroke={seriesColors[name]}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Data points */}
                {data.map((val, idx) => {
                  if (val === 0 && years.length > 30) return null;
                  const x = getX(idx);
                  const y = getY(val);
                  return (
                    <circle
                      key={idx}
                      cx={x}
                      cy={y}
                      r="3.5"
                      fill="#0A1222"
                      stroke={seriesColors[name]}
                      strokeWidth="2"
                      className="cursor-pointer transition-transform hover:scale-150"
                      onMouseEnter={() => setHoveredPoint({
                        year: years[idx],
                        series: name,
                        value: val,
                        total: seriesData.Total[idx],
                        success: seriesData.Success[idx],
                        failure: seriesData.Failure[idx],
                        x,
                        y
                      })}
                      onMouseLeave={() => setHoveredPoint(null)}
                    />
                  );
                })}
              </g>
            );
          })}

          {/* Hover Crosshair Marker */}
          {hoveredPoint && (
            <line
              x1={hoveredPoint.x}
              y1={padding.top}
              x2={hoveredPoint.x}
              y2={height - padding.bottom}
              stroke="rgba(57, 213, 242, 0.4)"
              strokeDasharray="3 3"
              strokeWidth="1.5"
            />
          )}
        </svg>

        {/* Hover Tooltip Overlay */}
        {hoveredPoint && (
          <div 
            className="absolute z-20 pointer-events-none p-3 rounded-xl bg-[#0A1222]/95 border border-[#39D5F2]/40 shadow-xl font-mono text-xs space-y-1 transform -translate-x-1/2 -translate-y-full -top-2"
            style={{ 
              left: `${(hoveredPoint.x / width) * 100}%`,
              top: `${hoveredPoint.y - 10}px`
            }}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-1 font-bold text-[#39D5F2]">
              <span>YEAR {hoveredPoint.year}</span>
              <span className="text-white">{hoveredPoint.total} Flights</span>
            </div>
            <div className="flex items-center justify-between gap-4 text-[#10B981]">
              <span>Success:</span>
              <span className="font-bold">{hoveredPoint.success} ({((hoveredPoint.success / (hoveredPoint.total || 1)) * 100).toFixed(1)}%)</span>
            </div>
            <div className="flex items-center justify-between gap-4 text-[#F43F5E]">
              <span>Failure:</span>
              <span className="font-bold">{hoveredPoint.failure} ({((hoveredPoint.failure / (hoveredPoint.total || 1)) * 100).toFixed(1)}%)</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
