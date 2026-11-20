import React, { useState, useMemo } from 'react';
import { CleanedMissionRecord, StudioConfig } from '../../../types';

interface BubbleChartStudioProps {
  missions: CleanedMissionRecord[];
  config: StudioConfig;
}

export const BubbleChartStudio: React.FC<BubbleChartStudioProps> = ({ missions, config }) => {
  const [hoveredBubble, setHoveredBubble] = useState<any | null>(null);
  const [groupBy, setGroupBy] = useState<'country' | 'vehicle' | 'agency'>('country');

  const bubbles = useMemo(() => {
    if (missions.length === 0) return [];

    const map = new Map<string, { label: string; count: number; success: number; mass: number }>();
    missions.forEach(m => {
      let key = m.launch_country || 'Unknown';
      if (groupBy === 'vehicle') key = m.launch_vehicle || 'Unknown';
      else if (groupBy === 'agency') key = m.agency || 'Unknown';

      const cur = map.get(key) || { label: key, count: 0, success: 0, mass: 0 };
      cur.count++;
      if (m.outcome === 'Success') cur.success++;
      if (m.payload_mass_t && !isNaN(m.payload_mass_t)) cur.mass += m.payload_mass_t;
      map.set(key, cur);
    });

    const list = Array.from(map.values())
      .filter(item => item.count >= 2) // Filter noise
      .map(item => ({
        label: item.label,
        count: item.count,
        success: item.success,
        successRate: Number(((item.success / item.count) * 100).toFixed(1)),
        mass: Number(item.mass.toFixed(1))
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 25);

    return list;
  }, [missions, groupBy]);

  const { maxX, maxY, maxR } = useMemo(() => {
    if (bubbles.length === 0) return { maxX: 10, maxY: 10, maxR: 10 };
    return {
      maxX: Math.max(...bubbles.map(b => b.count)) * 1.15,
      maxY: Math.max(...bubbles.map(b => b.mass)) * 1.15,
      maxR: Math.max(...bubbles.map(b => b.count))
    };
  }, [bubbles]);

  const width = 850;
  const height = 400;
  const padding = { top: 30, right: 30, bottom: 50, left: 70 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const getX = (val: number) => padding.left + (val / (maxX || 1)) * chartW;
  const getY = (val: number) => padding.top + chartH - (val / (maxY || 1)) * chartH;
  const getRadius = (count: number) => Math.max(7, Math.min(38, Math.sqrt(count / (maxR || 1)) * 38));

  if (missions.length === 0 || bubbles.length === 0) {
    return (
      <div className="h-[400px] flex items-center justify-center font-mono text-xs text-[#8798B3]">
        No records match the current filter selection.
      </div>
    );
  }

  const yTicks = [0, 0.25, 0.5, 0.75, 1.0].map(pct => Math.round(pct * maxY));
  const xTicks = [0, 0.25, 0.5, 0.75, 1.0].map(pct => Math.round(pct * maxX));

  return (
    <div className="space-y-4">
      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-[#8798B3] uppercase">GROUP BUBBLES BY:</span>
          {(['country', 'vehicle', 'agency'] as const).map(g => (
            <button
              key={g}
              onClick={() => setGroupBy(g)}
              className={`px-2.5 py-1 rounded-lg border uppercase transition text-[11px] ${
                groupBy === g
                  ? 'bg-[#39D5F2]/20 border-[#39D5F2] text-white font-bold'
                  : 'bg-white/5 border-white/10 text-[#8798B3] hover:text-white'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
        <span className="text-[10px] text-[#8798B3]">
          X: Flight Volume | Y: Total Payload Mass (t) | Bubble Size: Flights
        </span>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto min-w-[700px] select-none">
          {/* Axis border */}
          <rect
            x={padding.left}
            y={padding.top}
            width={chartW}
            height={chartH}
            fill="#050914"
            stroke="rgba(255,255,255,0.08)"
          />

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
                  stroke="rgba(255,255,255,0.06)" 
                />
                <text 
                  x={padding.left - 8} 
                  y={y + 3} 
                  fill="#8798B3" 
                  fontSize="9" 
                  fontFamily="monospace" 
                  textAnchor="end"
                >
                  {val >= 1000 ? `${(val / 1000).toFixed(0)}k t` : `${val} t`}
                </text>
              </g>
            );
          })}

          {xTicks.map(val => {
            const x = getX(val);
            return (
              <g key={val}>
                <line 
                  x1={x} 
                  y1={padding.top} 
                  x2={x} 
                  y2={height - padding.bottom} 
                  stroke="rgba(255,255,255,0.06)" 
                />
                <text 
                  x={x} 
                  y={height - padding.bottom + 15} 
                  fill="#8798B3" 
                  fontSize="9" 
                  fontFamily="monospace" 
                  textAnchor="middle"
                >
                  {val}
                </text>
              </g>
            );
          })}

          {/* Bubbles */}
          {bubbles.map((b, i) => {
            const cx = getX(b.count);
            const cy = getY(b.mass);
            const r = getRadius(b.count);
            const isHighSR = b.successRate >= 94;

            return (
              <g key={i}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill={isHighSR ? 'rgba(57, 213, 242, 0.45)' : 'rgba(244, 63, 94, 0.45)'}
                  stroke={isHighSR ? '#39D5F2' : '#F43F5E'}
                  strokeWidth="2"
                  className="hover:scale-125 transition-all cursor-pointer opacity-80 hover:opacity-100"
                  onMouseEnter={() => setHoveredBubble({ ...b, cx, cy })}
                  onMouseLeave={() => setHoveredBubble(null)}
                />
                {r > 16 && (
                  <text
                    x={cx}
                    y={cy + 3}
                    fill="#ffffff"
                    fontSize="9"
                    fontFamily="monospace"
                    textAnchor="middle"
                    className="pointer-events-none font-bold drop-shadow"
                  >
                    {b.label.slice(0, 6)}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {/* Hover Tooltip Overlay */}
        {hoveredBubble && (
          <div 
            className="absolute z-20 pointer-events-none p-3 rounded-xl bg-[#0A1222]/95 border border-[#39D5F2]/40 shadow-xl font-mono text-xs space-y-1 transform -translate-x-1/2 -translate-y-full -top-2"
            style={{ 
              left: `${(hoveredBubble.cx / width) * 100}%`,
              top: `${hoveredBubble.cy - 10}px`
            }}
          >
            <div className="font-bold text-[#39D5F2] border-b border-white/10 pb-1 flex justify-between gap-4">
              <span>{hoveredBubble.label}</span>
              <span className="text-white">{hoveredBubble.count} Launches</span>
            </div>
            <div className="text-[11px] text-[#8798B3] space-y-0.5 pt-0.5">
              <div>Total Mass Lifted: <strong className="text-white">{hoveredBubble.mass.toLocaleString()} t</strong></div>
              <div>Success Rate: <strong className="text-[#10B981]">{hoveredBubble.successRate}%</strong> ({hoveredBubble.success} ok)</div>
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-between text-xs font-mono text-[#8798B3] px-2">
        <span>Y: Total Payload Mass Delivered (t)</span>
        <span>X: Total Launch Count ({bubbles.length} entities plotted)</span>
      </div>
    </div>
  );
};
