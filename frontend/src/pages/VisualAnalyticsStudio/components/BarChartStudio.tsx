import React, { useState, useMemo } from 'react';
import { CleanedMissionRecord, StudioConfig } from '../../../types';

interface BarChartStudioProps {
  missions: CleanedMissionRecord[];
  config: StudioConfig;
}

export const BarChartStudio: React.FC<BarChartStudioProps> = ({ missions, config }) => {
  const [hoveredBar, setHoveredBar] = useState<any | null>(null);

  const dimensionKey: keyof CleanedMissionRecord = useMemo(() => {
    switch (config.dimension) {
      case 'agency': return 'agency';
      case 'launch_site': return 'launch_site';
      case 'launch_vehicle': return 'launch_vehicle';
      case 'country':
      default:
        return 'launch_country';
    }
  }, [config.dimension]);

  // Aggregate by dimension
  const barData = useMemo(() => {
    if (missions.length === 0) return [];

    const map = new Map<string, { total: number; success: number; failure: number; totalMass: number }>();
    missions.forEach(m => {
      const key = String(m[dimensionKey] || 'Unknown');
      const cur = map.get(key) || { total: 0, success: 0, failure: 0, totalMass: 0 };
      cur.total++;
      if (m.outcome === 'Success') cur.success++;
      else cur.failure++;
      if (m.payload_mass_t && !isNaN(m.payload_mass_t)) cur.totalMass += m.payload_mass_t;
      map.set(key, cur);
    });

    let list = Array.from(map.entries()).map(([label, val]) => {
      let metricVal = val.total;
      let metricSuffix = 'launches';
      if (config.metric === 'success_rate') {
        metricVal = Number(((val.success / (val.total || 1)) * 100).toFixed(1));
        metricSuffix = '% SR';
      } else if (config.metric === 'total_mass') {
        metricVal = Number(val.totalMass.toFixed(1));
        metricSuffix = 't';
      }

      return {
        label,
        total: val.total,
        success: val.success,
        failure: val.failure,
        successRate: Number(((val.success / (val.total || 1)) * 100).toFixed(1)),
        totalMass: Number(val.totalMass.toFixed(1)),
        value: metricVal,
        suffix: metricSuffix
      };
    });

    // Sorting
    if (config.sortOrder === 'asc') {
      list.sort((a, b) => a.value - b.value);
    } else if (config.sortOrder === 'alpha') {
      list.sort((a, b) => a.label.localeCompare(b.label));
    } else {
      list.sort((a, b) => b.value - a.value);
    }

    // Top N Slice
    const limit = typeof config.topN === 'number' ? config.topN : 12;
    return list.slice(0, limit);
  }, [missions, dimensionKey, config.metric, config.sortOrder, config.topN]);

  const maxVal = useMemo(() => {
    if (barData.length === 0) return 10;
    const peak = Math.max(...barData.map(b => b.value));
    return peak > 0 ? peak * 1.1 : 10;
  }, [barData]);

  if (missions.length === 0 || barData.length === 0) {
    return (
      <div className="h-[400px] flex items-center justify-center font-mono text-xs text-[#8798B3]">
        No records match the current filter selection.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Visual Canvas (Horizontal High-Information Bars) */}
      <div className="space-y-2.5">
        {barData.map((item, idx) => {
          const widthPct = Math.max(3, (item.value / maxVal) * 100);
          return (
            <div 
              key={item.label}
              className="group relative p-2 rounded-xl bg-[#0A1222]/80 hover:bg-[#101B2D] border border-white/5 transition flex items-center gap-3 font-mono text-xs cursor-pointer"
              onMouseEnter={() => setHoveredBar(item)}
              onMouseLeave={() => setHoveredBar(null)}
            >
              {/* Rank & Label */}
              <div className="w-48 shrink-0 flex items-center gap-2 truncate">
                <span className="text-[10px] text-[#8798B3] w-5 text-right font-bold">#{idx + 1}</span>
                <span className="text-white font-bold truncate text-[11px]" title={item.label}>
                  {item.label}
                </span>
              </div>

              {/* Bar track and bar fill */}
              <div className="flex-1 h-6 bg-white/5 rounded-lg overflow-hidden relative flex items-center">
                <div 
                  className="h-full bg-gradient-to-r from-[#39D5F2]/40 via-[#39D5F2]/80 to-[#10B981] rounded-lg transition-all duration-300 relative"
                  style={{ width: `${widthPct}%` }}
                >
                  <div className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-bold text-white drop-shadow">
                    {item.value.toLocaleString()} {item.suffix}
                  </div>
                </div>
              </div>

              {/* Compact side stats */}
              <div className="w-28 text-right shrink-0 flex items-center justify-end gap-2 text-[10px]">
                <span className="text-[#10B981] font-semibold">{item.successRate}% SR</span>
                <span className="text-[#8798B3]">({item.total} fl)</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Hover Floating Details Card */}
      {hoveredBar && (
        <div className="p-3 rounded-xl bg-[#0A1222] border border-[#39D5F2]/40 text-xs font-mono space-y-1.5 shadow-xl">
          <div className="flex justify-between items-center text-[#39D5F2] font-bold border-b border-white/10 pb-1">
            <span>{hoveredBar.label.toUpperCase()}</span>
            <span className="text-white">{hoveredBar.total} Total Flights</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] pt-1">
            <div className="p-1.5 rounded bg-white/5">
              <span className="text-[10px] text-[#8798B3] block">SUCCESSES</span>
              <span className="text-[#10B981] font-bold">{hoveredBar.success} ({hoveredBar.successRate}%)</span>
            </div>
            <div className="p-1.5 rounded bg-white/5">
              <span className="text-[10px] text-[#8798B3] block">FAILURES</span>
              <span className="text-[#F43F5E] font-bold">{hoveredBar.failure}</span>
            </div>
            <div className="p-1.5 rounded bg-white/5">
              <span className="text-[10px] text-[#8798B3] block">TOTAL MASS</span>
              <span className="text-white font-bold">{hoveredBar.totalMass.toLocaleString()} t</span>
            </div>
            <div className="p-1.5 rounded bg-white/5">
              <span className="text-[10px] text-[#8798B3] block">SUBSET SHARE</span>
              <span className="text-[#39D5F2] font-bold">{((hoveredBar.total / missions.length) * 100).toFixed(1)}%</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
