import React, { useState, useMemo } from 'react';
import { CleanedMissionRecord, StudioConfig } from '../../../types';

interface ScatterPlotStudioProps {
  missions: CleanedMissionRecord[];
  config: StudioConfig;
}

export const ScatterPlotStudio: React.FC<ScatterPlotStudioProps> = ({ missions, config }) => {
  const [hoveredPoint, setHoveredPoint] = useState<any | null>(null);
  const [xVar, setXVar] = useState<'payload_mass_t' | 'apogee_km' | 'perigee_km' | 'inclination_deg' | 'year'>('payload_mass_t');
  const [yVar, setYVar] = useState<'apogee_km' | 'payload_mass_t' | 'perigee_km' | 'inclination_deg' | 'year'>('apogee_km');
  const [xLog, setXLog] = useState<boolean>(false);
  const [yLog, setYLog] = useState<boolean>(true);
  const [colorBy, setColorBy] = useState<'outcome' | 'country'>('outcome');

  const varLabels: Record<string, string> = {
    payload_mass_t: 'Payload Mass (t)',
    apogee_km: 'Apogee Altitude (km)',
    perigee_km: 'Perigee Altitude (km)',
    inclination_deg: 'Orbital Inclination (°)',
    year: 'Launch Year'
  };

  // Filter valid numeric pairs
  const scatterData = useMemo(() => {
    const list: Array<{
      x: number;
      y: number;
      mission: CleanedMissionRecord;
    }> = [];

    missions.forEach(m => {
      let xVal = m[xVar];
      let yVal = m[yVar];

      if (xVal !== null && yVal !== null && !isNaN(xVal) && !isNaN(yVal)) {
        // Filter out negative values if log scale is enabled
        if (xLog && xVal <= 0) return;
        if (yLog && yVal <= 0) return;
        list.push({ x: xVal, y: yVal, mission: m });
      }
    });

    // Sample if too dense (limit to 1,000 points for smooth SVG rendering)
    if (list.length > 1000) {
      const step = Math.ceil(list.length / 1000);
      return list.filter((_, i) => i % step === 0);
    }
    return list;
  }, [missions, xVar, yVar, xLog, yLog]);

  const { xMin, xMax, yMin, yMax } = useMemo(() => {
    if (scatterData.length === 0) return { xMin: 0, xMax: 10, yMin: 0, yMax: 10 };
    const xVals = scatterData.map(d => xLog ? Math.log10(d.x) : d.x);
    const yVals = scatterData.map(d => yLog ? Math.log10(d.y) : d.y);
    return {
      xMin: Math.min(...xVals),
      xMax: Math.max(...xVals),
      yMin: Math.min(...yVals),
      yMax: Math.max(...yVals)
    };
  }, [scatterData, xLog, yLog]);

  const width = 850;
  const height = 420;
  const padding = { top: 30, right: 30, bottom: 50, left: 70 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const getPixelX = (val: number) => {
    const v = xLog ? Math.log10(val) : val;
    const range = xMax - xMin || 1;
    return padding.left + ((v - xMin) / range) * chartW;
  };

  const getPixelY = (val: number) => {
    const v = yLog ? Math.log10(val) : val;
    const range = yMax - yMin || 1;
    return padding.top + chartH - ((v - yMin) / range) * chartH;
  };

  const getColor = (m: CleanedMissionRecord) => {
    if (colorBy === 'outcome') {
      return m.outcome === 'Success' ? '#10B981' : '#F43F5E';
    }
    // Color by top countries
    if (m.launch_country === 'USA') return '#39D5F2';
    if (m.launch_country === 'USSR' || m.launch_country === 'Russia') return '#F59E0B';
    if (m.launch_country === 'China') return '#F43F5E';
    if (m.launch_country === 'France') return '#648CFF';
    return '#A78BFA';
  };

  if (scatterData.length === 0) {
    return (
      <div className="h-[400px] flex items-center justify-center font-mono text-xs text-[#8798B3]">
        No missions contain valid recorded numeric values for both {varLabels[xVar]} and {varLabels[yVar]}.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Configuration Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex flex-wrap items-center gap-3">
          {/* X Axis Selector */}
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-[#8798B3] uppercase">X-AXIS:</span>
            <select
              value={xVar}
              onChange={(e) => setXVar(e.target.value as any)}
              className="bg-[#101B2D] border border-white/10 rounded-lg px-2 py-1 text-xs text-white"
            >
              {Object.entries(varLabels).map(([k, label]) => (
                <option key={k} value={k}>{label}</option>
              ))}
            </select>
            <label className="flex items-center gap-1 text-[10px] text-[#8798B3] ml-1">
              <input 
                type="checkbox" 
                checked={xLog} 
                onChange={(e) => setXLog(e.target.checked)} 
                className="accent-[#39D5F2]"
              />
              Log
            </label>
          </div>

          {/* Y Axis Selector */}
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-[#8798B3] uppercase">Y-AXIS:</span>
            <select
              value={yVar}
              onChange={(e) => setYVar(e.target.value as any)}
              className="bg-[#101B2D] border border-white/10 rounded-lg px-2 py-1 text-xs text-white"
            >
              {Object.entries(varLabels).map(([k, label]) => (
                <option key={k} value={k}>{label}</option>
              ))}
            </select>
            <label className="flex items-center gap-1 text-[10px] text-[#8798B3] ml-1">
              <input 
                type="checkbox" 
                checked={yLog} 
                onChange={(e) => setYLog(e.target.checked)} 
                className="accent-[#39D5F2]"
              />
              Log
            </label>
          </div>
        </div>

        {/* Color By Selector */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-[#8798B3] uppercase">COLOR BY:</span>
          <button
            onClick={() => setColorBy('outcome')}
            className={`px-2.5 py-1 rounded-lg border transition text-[11px] ${
              colorBy === 'outcome'
                ? 'bg-white/10 border-white/30 text-white font-bold'
                : 'text-[#8798B3] border-transparent hover:text-white'
            }`}
          >
            Outcome
          </button>
          <button
            onClick={() => setColorBy('country')}
            className={`px-2.5 py-1 rounded-lg border transition text-[11px] ${
              colorBy === 'country'
                ? 'bg-white/10 border-white/30 text-white font-bold'
                : 'text-[#8798B3] border-transparent hover:text-white'
            }`}
          >
            Country
          </button>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto min-w-[700px] select-none">
          {/* Axis border rectangle */}
          <rect
            x={padding.left}
            y={padding.top}
            width={chartW}
            height={chartH}
            fill="#050914"
            stroke="rgba(255,255,255,0.1)"
          />

          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1.0].map(pct => {
            const y = padding.top + chartH * (1 - pct);
            const val = yLog 
              ? Math.pow(10, yMin + pct * (yMax - yMin)) 
              : yMin + pct * (yMax - yMin);
            return (
              <g key={pct}>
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
                  {val >= 1000 ? `${(val / 1000).toFixed(0)}k` : val.toFixed(0)}
                </text>
              </g>
            );
          })}

          {/* X Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1.0].map(pct => {
            const x = padding.left + chartW * pct;
            const val = xLog 
              ? Math.pow(10, xMin + pct * (xMax - xMin)) 
              : xMin + pct * (xMax - xMin);
            return (
              <g key={pct}>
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
                  {val >= 1000 ? `${(val / 1000).toFixed(0)}k` : val.toFixed(0)}
                </text>
              </g>
            );
          })}

          {/* Scatter points */}
          {scatterData.map((pt, idx) => {
            const cx = getPixelX(pt.x);
            const cy = getPixelY(pt.y);
            const col = getColor(pt.mission);
            return (
              <circle
                key={idx}
                cx={cx}
                cy={cy}
                r="3"
                fill={col}
                opacity={0.65}
                className="hover:opacity-100 hover:scale-150 transition-all cursor-pointer"
                onMouseEnter={() => setHoveredPoint({
                  ...pt,
                  cx,
                  cy
                })}
                onMouseLeave={() => setHoveredPoint(null)}
              />
            );
          })}
        </svg>

        {/* Hover Tooltip Overlay */}
        {hoveredPoint && (
          <div 
            className="absolute z-20 pointer-events-none p-3 rounded-xl bg-[#0A1222]/95 border border-[#39D5F2]/40 shadow-xl font-mono text-xs space-y-1 transform -translate-x-1/2 -translate-y-full -top-2"
            style={{ 
              left: `${(hoveredPoint.cx / width) * 100}%`,
              top: `${hoveredPoint.cy - 10}px`
            }}
          >
            <div className="font-bold text-[#39D5F2] border-b border-white/10 pb-1 flex justify-between gap-4">
              <span>{hoveredPoint.mission.mission || hoveredPoint.mission.flight || 'Flight Record'}</span>
              <span className={hoveredPoint.mission.outcome === 'Success' ? 'text-[#10B981]' : 'text-[#F43F5E]'}>
                {hoveredPoint.mission.outcome}
              </span>
            </div>
            <div className="text-[11px] text-[#8798B3] space-y-0.5 pt-0.5">
              <div>Vehicle: <span className="text-white">{hoveredPoint.mission.launch_vehicle}</span></div>
              <div>Country: <span className="text-white">{hoveredPoint.mission.launch_country}</span> ({hoveredPoint.mission.year})</div>
              <div>{varLabels[xVar]}: <span className="text-[#39D5F2] font-bold">{hoveredPoint.x.toLocaleString()}</span></div>
              <div>{varLabels[yVar]}: <span className="text-[#39D5F2] font-bold">{hoveredPoint.y.toLocaleString()}</span></div>
            </div>
          </div>
        )}
      </div>

      {/* Axis Labels */}
      <div className="flex justify-between text-xs font-mono text-[#8798B3] px-4">
        <span>Y: {varLabels[yVar]} {yLog ? '(Log scale)' : ''}</span>
        <span>X: {varLabels[xVar]} {xLog ? '(Log scale)' : ''} ({scatterData.length.toLocaleString()} plotted points)</span>
      </div>
    </div>
  );
};
