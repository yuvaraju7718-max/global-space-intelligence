import React, { useState, useMemo } from 'react';
import { CleanedMissionRecord, StudioConfig } from '../../../types';

interface BoxPlotStudioProps {
  missions: CleanedMissionRecord[];
  config: StudioConfig;
}

interface BoxPlotGroup {
  groupName: string;
  count: number;
  min: number;
  q1: number;
  median: number;
  q3: number;
  max: number;
  whiskerLow: number;
  whiskerHigh: number;
  outliers: number[];
}

export const BoxPlotStudio: React.FC<BoxPlotStudioProps> = ({ missions, config }) => {
  const [metricVar, setMetricVar] = useState<'payload_mass_t' | 'apogee_km' | 'inclination_deg' | 'perigee_km'>('payload_mass_t');
  const [groupBy, setGroupBy] = useState<'country' | 'decade' | 'class'>('country');
  const [hoveredBox, setHoveredBox] = useState<BoxPlotGroup | null>(null);

  const varLabels: Record<string, string> = {
    payload_mass_t: 'Payload Mass (t)',
    apogee_km: 'Apogee Altitude (km)',
    perigee_km: 'Perigee Altitude (km)',
    inclination_deg: 'Orbital Inclination (°)'
  };

  // Compute mathematical box-and-whisker stats for each group
  const boxGroups = useMemo<BoxPlotGroup[]>(() => {
    if (missions.length === 0) return [];

    const groupMap = new Map<string, number[]>();

    missions.forEach(m => {
      const val = m[metricVar];
      if (val !== null && !isNaN(val)) {
        let gKey = '';
        if (groupBy === 'decade') {
          gKey = `${Math.floor(m.year / 10) * 10}s`;
        } else if (groupBy === 'class') {
          gKey = m.launch_class || 'Unknown';
        } else {
          gKey = m.launch_country || 'Unknown';
        }

        const list = groupMap.get(gKey) || [];
        list.push(val);
        groupMap.set(gKey, list);
      }
    });

    let keys = Array.from(groupMap.keys());
    if (groupBy === 'country') {
      keys.sort((a, b) => (groupMap.get(b)?.length || 0) - (groupMap.get(a)?.length || 0));
      keys = keys.slice(0, 6); // Top 6 countries
    } else if (groupBy === 'decade') {
      keys.sort();
    }

    const results: BoxPlotGroup[] = [];

    keys.forEach(k => {
      const vals = groupMap.get(k) || [];
      if (vals.length < 4) return; // Need sufficient points for quartiles

      vals.sort((a, b) => a - b);
      const n = vals.length;
      const min = vals[0];
      const max = vals[n - 1];

      const q1 = vals[Math.floor(n * 0.25)];
      const median = vals[Math.floor(n * 0.50)];
      const q3 = vals[Math.floor(n * 0.75)];
      const iqr = q3 - q1;

      const lowerLimit = q1 - 1.5 * iqr;
      const upperLimit = q3 + 1.5 * iqr;

      const nonOutliers = vals.filter(v => v >= lowerLimit && v <= upperLimit);
      const whiskerLow = nonOutliers.length > 0 ? nonOutliers[0] : min;
      const whiskerHigh = nonOutliers.length > 0 ? nonOutliers[nonOutliers.length - 1] : max;
      const outliers = vals.filter(v => v < lowerLimit || v > upperLimit);

      results.push({
        groupName: k,
        count: n,
        min: Number(min.toFixed(2)),
        q1: Number(q1.toFixed(2)),
        median: Number(median.toFixed(2)),
        q3: Number(q3.toFixed(2)),
        max: Number(max.toFixed(2)),
        whiskerLow: Number(whiskerLow.toFixed(2)),
        whiskerHigh: Number(whiskerHigh.toFixed(2)),
        outliers: outliers.slice(0, 20).map(v => Number(v.toFixed(2)))
      });
    });

    return results;
  }, [missions, metricVar, groupBy]);

  const { overallMin, overallMax } = useMemo(() => {
    if (boxGroups.length === 0) return { overallMin: 0, overallMax: 10 };
    const allMins = boxGroups.map(b => b.whiskerLow);
    const allMaxs = boxGroups.map(b => b.whiskerHigh);
    return {
      overallMin: Math.min(0, Math.min(...allMins)),
      overallMax: Math.max(...allMaxs) * 1.15
    };
  }, [boxGroups]);

  const width = 850;
  const height = 400;
  const padding = { top: 30, right: 30, bottom: 50, left: 70 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const getY = (val: number) => {
    const range = overallMax - overallMin || 1;
    return padding.top + chartH - ((val - overallMin) / range) * chartH;
  };

  if (missions.length === 0 || boxGroups.length === 0) {
    return (
      <div className="h-[400px] flex items-center justify-center font-mono text-xs text-[#8798B3]">
        Insufficient continuous records for statistical box plot calculation.
      </div>
    );
  }

  const yTicks = [0, 0.25, 0.5, 0.75, 1.0].map(pct => overallMin + pct * (overallMax - overallMin));

  return (
    <div className="space-y-4">
      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-[#8798B3] uppercase">METRIC:</span>
            <select
              value={metricVar}
              onChange={(e) => setMetricVar(e.target.value as any)}
              className="bg-[#101B2D] border border-white/10 rounded-lg px-2 py-1 text-xs text-white"
            >
              {Object.entries(varLabels).map(([k, label]) => (
                <option key={k} value={k}>{label}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-[#8798B3] uppercase">GROUP BY:</span>
            {(['country', 'decade', 'class'] as const).map(g => (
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
        </div>

        <span className="text-[10px] text-[#8798B3]">
          Quartiles (Q1, Median Q2, Q3) with 1.5×IQR Whiskers
        </span>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto min-w-[700px] select-none">
          {/* Grid lines */}
          {yTicks.map((val, idx) => {
            const y = getY(val);
            return (
              <g key={idx}>
                <line 
                  x1={padding.left} 
                  y1={y} 
                  x2={width - padding.right} 
                  y2={y} 
                  stroke="rgba(255,255,255,0.06)" 
                  strokeDasharray="4 4" 
                />
                <text 
                  x={padding.left - 8} 
                  y={y + 4} 
                  fill="#8798B3" 
                  fontSize="10" 
                  fontFamily="monospace" 
                  textAnchor="end"
                >
                  {val >= 1000 ? `${(val / 1000).toFixed(0)}k` : val.toFixed(1)}
                </text>
              </g>
            );
          })}

          {/* Box & Whisker geometry */}
          {boxGroups.map((box, i) => {
            const colW = chartW / boxGroups.length;
            const cx = padding.left + i * colW + colW / 2;
            const boxW = Math.min(50, colW * 0.55);

            const yQ3 = getY(box.q3);
            const yMedian = getY(box.median);
            const yQ1 = getY(box.q1);
            const yWhiskerHigh = getY(box.whiskerHigh);
            const yWhiskerLow = getY(box.whiskerLow);

            return (
              <g 
                key={box.groupName}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredBox(box)}
                onMouseLeave={() => setHoveredBox(null)}
              >
                {/* Vertical Whisker Center Line */}
                <line
                  x1={cx}
                  y1={yWhiskerHigh}
                  x2={cx}
                  y2={yWhiskerLow}
                  stroke="#39D5F2"
                  strokeWidth="1.5"
                  strokeDasharray="2 2"
                />

                {/* Top Whisker T-bar */}
                <line
                  x1={cx - boxW / 3}
                  y1={yWhiskerHigh}
                  x2={cx + boxW / 3}
                  y2={yWhiskerHigh}
                  stroke="#39D5F2"
                  strokeWidth="2"
                />

                {/* Bottom Whisker T-bar */}
                <line
                  x1={cx - boxW / 3}
                  y1={yWhiskerLow}
                  x2={cx + boxW / 3}
                  y2={yWhiskerLow}
                  stroke="#39D5F2"
                  strokeWidth="2"
                />

                {/* Box (Q1 to Q3) */}
                <rect
                  x={cx - boxW / 2}
                  y={yQ3}
                  width={boxW}
                  height={Math.max(2, yQ1 - yQ3)}
                  fill="rgba(57, 213, 242, 0.25)"
                  stroke="#39D5F2"
                  strokeWidth="2"
                  rx="3"
                  className="hover:fill-opacity-40 transition"
                />

                {/* Median Line */}
                <line
                  x1={cx - boxW / 2}
                  y1={yMedian}
                  x2={cx + boxW / 2}
                  y2={yMedian}
                  stroke="#10B981"
                  strokeWidth="2.5"
                />

                {/* Outliers dots */}
                {box.outliers.map((outVal, oIdx) => (
                  <circle
                    key={oIdx}
                    cx={cx}
                    cy={getY(outVal)}
                    r="2.5"
                    fill="#F43F5E"
                    opacity={0.7}
                  />
                ))}

                {/* Group label */}
                <text
                  x={cx}
                  y={height - padding.bottom + 18}
                  fill="#ffffff"
                  fontSize="10"
                  fontFamily="monospace"
                  textAnchor="middle"
                  className="font-bold"
                >
                  {box.groupName}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Hover Tooltip Overlay */}
        {hoveredBox && (
          <div className="p-3 rounded-xl bg-[#0A1222] border border-[#39D5F2]/40 text-xs font-mono space-y-1.5 shadow-xl">
            <div className="font-bold text-[#39D5F2] border-b border-white/10 pb-1 flex justify-between gap-4">
              <span>{hoveredBox.groupName.toUpperCase()}</span>
              <span className="text-white">{hoveredBox.count.toLocaleString()} Recorded Missions</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px] pt-0.5">
              <div>Median (Q2): <strong className="text-[#10B981]">{hoveredBox.median}</strong></div>
              <div>Upper Quartile (Q3): <strong className="text-white">{hoveredBox.q3}</strong></div>
              <div>Lower Quartile (Q1): <strong className="text-white">{hoveredBox.q1}</strong></div>
              <div>IQR: <strong className="text-[#39D5F2]">{(hoveredBox.q3 - hoveredBox.q1).toFixed(2)}</strong></div>
              <div>Max Whisker: <strong className="text-white">{hoveredBox.whiskerHigh}</strong></div>
              <div>Min Whisker: <strong className="text-white">{hoveredBox.whiskerLow}</strong></div>
            </div>
            {hoveredBox.outliers.length > 0 && (
              <div className="text-[10px] text-[#F43F5E] pt-1 border-t border-white/5">
                {hoveredBox.outliers.length} Outlier points detected outside 1.5×IQR
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex justify-between text-xs font-mono text-[#8798B3] px-2">
        <span>Y: {varLabels[metricVar]}</span>
        <span>Green line: Median | Cyan box: Interquartile Range (Q1–Q3) | Red dots: Outliers</span>
      </div>
    </div>
  );
};
