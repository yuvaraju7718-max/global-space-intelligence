import React, { useState, useMemo } from 'react';
import { CleanedMissionRecord, StudioConfig } from '../../../types';

interface StackedBarChartStudioProps {
  missions: CleanedMissionRecord[];
  config: StudioConfig;
}

export const StackedBarChartStudio: React.FC<StackedBarChartStudioProps> = ({ missions, config }) => {
  const [hoveredItem, setHoveredItem] = useState<any | null>(null);
  const [stackMode, setStackMode] = useState<'count' | 'percent'>('count');
  const [categoryType, setCategoryType] = useState<'country' | 'decade' | 'agency' | 'vehicle' | 'site'>('country');

  const aggregatedData = useMemo(() => {
    if (missions.length === 0) return [];

    const map = new Map<string, { success: number; failure: number; total: number }>();

    missions.forEach(m => {
      let key = '';
      if (categoryType === 'decade') {
        const decStart = Math.floor(m.year / 10) * 10;
        key = `${decStart}s`;
      } else if (categoryType === 'agency') {
        key = m.agency || 'Unknown';
      } else if (categoryType === 'vehicle') {
        key = m.launch_vehicle || 'Unknown';
      } else if (categoryType === 'site') {
        key = m.launch_site || 'Unknown';
      } else {
        key = m.launch_country || 'Unknown';
      }

      const cur = map.get(key) || { success: 0, failure: 0, total: 0 };
      cur.total++;
      if (m.outcome === 'Success') cur.success++;
      else cur.failure++;
      map.set(key, cur);
    });

    let list = Array.from(map.entries()).map(([label, val]) => ({
      label,
      success: val.success,
      failure: val.failure,
      total: val.total,
      successRate: Number(((val.success / (val.total || 1)) * 100).toFixed(1)),
      failureRate: Number(((val.failure / (val.total || 1)) * 100).toFixed(1))
    }));

    if (categoryType === 'decade') {
      list.sort((a, b) => a.label.localeCompare(b.label));
    } else {
      list.sort((a, b) => b.total - a.total);
      list = list.slice(0, 12); // Top 12 categories
    }

    return list;
  }, [missions, categoryType]);

  const maxTotal = useMemo(() => {
    if (aggregatedData.length === 0) return 10;
    const peak = Math.max(...aggregatedData.map(d => d.total));
    return peak > 0 ? peak : 10;
  }, [aggregatedData]);

  if (missions.length === 0 || aggregatedData.length === 0) {
    return (
      <div className="h-[400px] flex items-center justify-center font-mono text-xs text-[#8798B3]">
        No records match the current filter selection.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Category and Mode Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-[#8798B3] uppercase">GROUP BY:</span>
          {(['country', 'decade', 'agency', 'vehicle', 'site'] as const).map(cat => (
            <button
              key={cat}
              onClick={() => setCategoryType(cat)}
              className={`px-2.5 py-1 rounded-lg border uppercase transition text-[11px] ${
                categoryType === cat
                  ? 'bg-[#39D5F2]/20 border-[#39D5F2] text-white font-bold'
                  : 'bg-white/5 border-white/10 text-[#8798B3] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] text-[#8798B3] uppercase">MODE:</span>
          <button
            onClick={() => setStackMode('count')}
            className={`px-2.5 py-1 rounded-lg border transition text-[11px] ${
              stackMode === 'count'
                ? 'bg-white/10 border-white/30 text-white font-bold'
                : 'text-[#8798B3] border-transparent hover:text-white'
            }`}
          >
            Absolute Count
          </button>
          <button
            onClick={() => setStackMode('percent')}
            className={`px-2.5 py-1 rounded-lg border transition text-[11px] ${
              stackMode === 'percent'
                ? 'bg-white/10 border-white/30 text-white font-bold'
                : 'text-[#8798B3] border-transparent hover:text-white'
            }`}
          >
            100% Normalized
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 text-xs font-mono justify-end">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-[#10B981]" />
          <span className="text-white font-bold">Success</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-[#F43F5E]" />
          <span className="text-white font-bold">Failure</span>
        </div>
      </div>

      {/* Stacked Bars List */}
      <div className="space-y-2">
        {aggregatedData.map(item => {
          let successWidth = 0;
          let failureWidth = 0;
          let totalBarWidth = 100;

          if (stackMode === 'percent') {
            successWidth = item.successRate;
            failureWidth = item.failureRate;
          } else {
            totalBarWidth = Math.max(5, (item.total / maxTotal) * 100);
            successWidth = (item.success / item.total) * 100;
            failureWidth = (item.failure / item.total) * 100;
          }

          return (
            <div 
              key={item.label}
              className="p-2 rounded-xl bg-[#0A1222]/80 hover:bg-[#101B2D] border border-white/5 transition flex items-center gap-3 font-mono text-xs cursor-pointer"
              onMouseEnter={() => setHoveredItem(item)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <div className="w-40 shrink-0 font-bold text-white truncate text-[11px]" title={item.label}>
                {item.label}
              </div>

              {/* Stacked bar container */}
              <div className="flex-1 h-6 bg-white/5 rounded-lg overflow-hidden flex items-center">
                <div 
                  className="h-full flex rounded-lg overflow-hidden transition-all duration-300"
                  style={{ width: `${totalBarWidth}%` }}
                >
                  {/* Success segment */}
                  <div 
                    className="h-full bg-[#10B981] flex items-center justify-center text-[10px] text-white font-bold"
                    style={{ width: `${successWidth}%` }}
                    title={`Success: ${item.success} (${item.successRate}%)`}
                  >
                    {successWidth > 15 && `${item.success}`}
                  </div>
                  {/* Failure segment */}
                  <div 
                    className="h-full bg-[#F43F5E] flex items-center justify-center text-[10px] text-white font-bold"
                    style={{ width: `${failureWidth}%` }}
                    title={`Failure: ${item.failure} (${item.failureRate}%)`}
                  >
                    {failureWidth > 15 && `${item.failure}`}
                  </div>
                </div>
              </div>

              {/* Total label */}
              <div className="w-24 text-right shrink-0 text-[11px] text-[#8798B3]">
                <strong className="text-white">{item.total}</strong> fl ({item.successRate}%)
              </div>
            </div>
          );
        })}
      </div>

      {/* Hover Card */}
      {hoveredItem && (
        <div className="p-3 rounded-xl bg-[#0A1222] border border-[#39D5F2]/40 text-xs font-mono space-y-1 shadow-xl">
          <div className="flex justify-between items-center text-[#39D5F2] font-bold border-b border-white/10 pb-1">
            <span>{hoveredItem.label.toUpperCase()}</span>
            <span className="text-white">{hoveredItem.total} Total Flights</span>
          </div>
          <div className="grid grid-cols-2 gap-3 pt-1">
            <div className="flex justify-between text-[#10B981]">
              <span>Successful:</span>
              <span className="font-bold">{hoveredItem.success} ({hoveredItem.successRate}%)</span>
            </div>
            <div className="flex justify-between text-[#F43F5E]">
              <span>Failed:</span>
              <span className="font-bold">{hoveredItem.failure} ({hoveredItem.failureRate}%)</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
