import React, { useState, useMemo } from 'react';
import { CleanedMissionRecord, StudioConfig } from '../../../types';

interface HistogramStudioProps {
  missions: CleanedMissionRecord[];
  config: StudioConfig;
}

export const HistogramStudio: React.FC<HistogramStudioProps> = ({ missions, config }) => {
  const [hoveredBin, setHoveredBin] = useState<any | null>(null);
  const [variable, setVariable] = useState<'payload_mass_t' | 'apogee_km' | 'perigee_km' | 'inclination_deg' | 'year'>('payload_mass_t');
  const [binCount, setBinCount] = useState<number>(15);
  const [useLog, setUseLog] = useState<boolean>(false);

  const varLabels: Record<string, string> = {
    payload_mass_t: 'Payload Mass (t)',
    apogee_km: 'Apogee Altitude (km)',
    perigee_km: 'Perigee Altitude (km)',
    inclination_deg: 'Orbital Inclination (°)',
    year: 'Launch Year'
  };

  const { bins, mean, median, maxFreq, totalValid } = useMemo(() => {
    const rawVals: number[] = [];
    missions.forEach(m => {
      const v = m[variable];
      if (v !== null && !isNaN(v)) {
        if (useLog && v <= 0) return;
        rawVals.push(v);
      }
    });

    if (rawVals.length === 0) {
      return { bins: [], mean: 0, median: 0, maxFreq: 10, totalValid: 0 };
    }

    const vals = useLog ? rawVals.map(v => Math.log10(v)) : rawVals;
    const minVal = Math.min(...vals);
    const maxVal = Math.max(...vals);
    const range = maxVal - minVal || 1;
    const binSize = range / binCount;

    const binBuckets: Array<{
      index: number;
      min: number;
      max: number;
      count: number;
      pct: number;
    }> = [];

    for (let i = 0; i < binCount; i++) {
      const bMin = minVal + i * binSize;
      const bMax = minVal + (i + 1) * binSize;
      binBuckets.push({
        index: i,
        min: useLog ? Math.pow(10, bMin) : bMin,
        max: useLog ? Math.pow(10, bMax) : bMax,
        count: 0,
        pct: 0
      });
    }

    vals.forEach(v => {
      let bIdx = Math.floor((v - minVal) / binSize);
      if (bIdx >= binCount) bIdx = binCount - 1;
      if (bIdx >= 0) binBuckets[bIdx].count++;
    });

    binBuckets.forEach(b => {
      b.pct = Number(((b.count / rawVals.length) * 100).toFixed(1));
    });

    // Statistical Mean and Median
    const sum = rawVals.reduce((a, b) => a + b, 0);
    const avg = sum / rawVals.length;
    const sorted = [...rawVals].sort((a, b) => a - b);
    const med = sorted[Math.floor(sorted.length / 2)];
    const peakFreq = Math.max(...binBuckets.map(b => b.count));

    return {
      bins: binBuckets,
      mean: avg,
      median: med,
      maxFreq: peakFreq > 0 ? peakFreq * 1.15 : 10,
      totalValid: rawVals.length
    };
  }, [missions, variable, binCount, useLog]);

  const width = 850;
  const height = 400;
  const padding = { top: 30, right: 30, bottom: 50, left: 65 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  if (missions.length === 0 || bins.length === 0) {
    return (
      <div className="h-[400px] flex items-center justify-center font-mono text-xs text-[#8798B3]">
        No valid recorded numerical values for {varLabels[variable]}.
      </div>
    );
  }

  const yTicks = [0, 0.25, 0.5, 0.75, 1.0].map(pct => Math.round(pct * maxFreq));

  return (
    <div className="space-y-4">
      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-[#8798B3] uppercase">VARIABLE:</span>
            <select
              value={variable}
              onChange={(e) => setVariable(e.target.value as any)}
              className="bg-[#101B2D] border border-white/10 rounded-lg px-2 py-1 text-xs text-white"
            >
              {Object.entries(varLabels).map(([k, label]) => (
                <option key={k} value={k}>{label}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-[#8798B3] uppercase">BINS:</span>
            {[10, 15, 20, 25].map(b => (
              <button
                key={b}
                onClick={() => setBinCount(b)}
                className={`px-2 py-0.5 rounded border text-[11px] ${
                  binCount === b
                    ? 'bg-[#39D5F2]/20 border-[#39D5F2] text-white font-bold'
                    : 'bg-white/5 border-white/10 text-[#8798B3]'
                }`}
              >
                {b}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-1 text-[11px] text-[#8798B3]">
            <input
              type="checkbox"
              checked={useLog}
              onChange={(e) => setUseLog(e.target.checked)}
              className="accent-[#39D5F2]"
            />
            Log Scale
          </label>
        </div>

        {/* Statistical Summary Tags */}
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-[#39D5F2]/10 border border-[#39D5F2]/20 text-[#39D5F2]">
            Mean μ: <strong>{mean >= 1000 ? `${(mean / 1000).toFixed(1)}k` : mean.toFixed(1)}</strong>
          </span>
          <span className="px-2 py-1 rounded bg-[#10B981]/10 border border-[#10B981]/20 text-[#10B981]">
            Median M: <strong>{median >= 1000 ? `${(median / 1000).toFixed(1)}k` : median.toFixed(1)}</strong>
          </span>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto min-w-[700px] select-none">
          {/* Grid lines */}
          {yTicks.map(val => {
            const y = padding.top + chartH - (val / maxFreq) * chartH;
            return (
              <g key={val}>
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
                  {val.toLocaleString()}
                </text>
              </g>
            );
          })}

          {/* Histogram Bars */}
          {bins.map((bin, i) => {
            const barW = (chartW / bins.length) * 0.92;
            const barGap = (chartW / bins.length) * 0.08;
            const x = padding.left + i * (barW + barGap);
            const barH = (bin.count / maxFreq) * chartH;
            const y = padding.top + chartH - barH;

            return (
              <g key={i}>
                <rect
                  x={x}
                  y={y}
                  width={barW}
                  height={barH}
                  fill="url(#histGradient)"
                  stroke="#39D5F2"
                  strokeWidth="1"
                  className="hover:opacity-100 opacity-80 cursor-pointer transition-all"
                  onMouseEnter={() => setHoveredBin(bin)}
                  onMouseLeave={() => setHoveredBin(null)}
                />
                {/* Bin Range Ticks */}
                {i % 2 === 0 && (
                  <text
                    x={x + barW / 2}
                    y={height - padding.bottom + 15}
                    fill="#8798B3"
                    fontSize="9"
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    {bin.min >= 1000 ? `${(bin.min / 1000).toFixed(0)}k` : bin.min.toFixed(0)}
                  </text>
                )}
              </g>
            );
          })}

          <defs>
            <linearGradient id="histGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#39D5F2" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.3" />
            </linearGradient>
          </defs>
        </svg>

        {/* Hover Tooltip Overlay */}
        {hoveredBin && (
          <div className="p-3 rounded-xl bg-[#0A1222] border border-[#39D5F2]/40 text-xs font-mono space-y-1 shadow-xl">
            <div className="font-bold text-[#39D5F2] border-b border-white/10 pb-1 flex justify-between gap-4">
              <span>BIN: {hoveredBin.min.toFixed(1)} – {hoveredBin.max.toFixed(1)}</span>
              <span className="text-white">{hoveredBin.count.toLocaleString()} Missions</span>
            </div>
            <div className="flex justify-between gap-4 text-[#8798B3] text-[11px] pt-0.5">
              <span>Proportion of Records:</span>
              <span className="text-[#10B981] font-bold">{hoveredBin.pct}% of total</span>
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-between text-xs font-mono text-[#8798B3] px-2">
        <span>Y: Frequency Count (Number of Missions)</span>
        <span>X: {varLabels[variable]} ({totalValid.toLocaleString()} valid measurements)</span>
      </div>
    </div>
  );
};
