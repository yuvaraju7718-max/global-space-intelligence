import React, { useState, useMemo } from 'react';
import { CleanedMissionRecord, StudioConfig } from '../../../types';

interface TreemapStudioProps {
  missions: CleanedMissionRecord[];
  config: StudioConfig;
}

interface TreemapNode {
  name: string;
  parent: string;
  value: number;
  success: number;
  successRate: number;
  x: number;
  y: number;
  w: number;
  h: number;
}

export const TreemapStudio: React.FC<TreemapStudioProps> = ({ missions, config }) => {
  const [hierarchy, setHierarchy] = useState<'country-agency' | 'country-vehicle' | 'agency-vehicle'>('country-agency');
  const [hoveredTile, setHoveredTile] = useState<TreemapNode | null>(null);

  // Layout mathematical slice-and-dice treemap partition
  const tiles = useMemo<TreemapNode[]>(() => {
    if (missions.length === 0) return [];

    // Group by parent and child
    const map = new Map<string, { parent: string; name: string; value: number; success: number }>();
    missions.forEach(m => {
      let p = '';
      let c = '';
      if (hierarchy === 'country-agency') {
        p = m.launch_country || 'Unknown';
        c = m.agency || 'Unknown';
      } else if (hierarchy === 'country-vehicle') {
        p = m.launch_country || 'Unknown';
        c = m.launch_vehicle || 'Unknown';
      } else {
        p = m.agency || 'Unknown';
        c = m.launch_vehicle || 'Unknown';
      }

      const key = `${p}___${c}`;
      const cur = map.get(key) || { parent: p, name: c, value: 0, success: 0 };
      cur.value++;
      if (m.outcome === 'Success') cur.success++;
      map.set(key, cur);
    });

    // Top 20 tiles for clean UI
    const sorted = Array.from(map.values())
      .sort((a, b) => b.value - a.value)
      .slice(0, 20);

    const totalVal = sorted.reduce((sum, item) => sum + item.value, 0) || 1;

    // Geometric partitioning in 100x100 space
    let curX = 0;
    let curY = 0;
    let remW = 100;
    let remH = 100;
    let remVal = totalVal;

    const result: TreemapNode[] = [];

    sorted.forEach((item, idx) => {
      const share = item.value / remVal;
      let w = 0;
      let h = 0;

      if (idx % 2 === 0) {
        // Vertical slice
        w = Math.max(8, remW * share);
        h = remH;
        result.push({
          name: item.name,
          parent: item.parent,
          value: item.value,
          success: item.success,
          successRate: Number(((item.success / item.value) * 100).toFixed(1)),
          x: curX,
          y: curY,
          w: Math.min(100 - curX, w),
          h: remH
        });
        curX += w;
        remW = Math.max(0, remW - w);
      } else {
        // Horizontal slice
        w = remW;
        h = Math.max(8, remH * share);
        result.push({
          name: item.name,
          parent: item.parent,
          value: item.value,
          success: item.success,
          successRate: Number(((item.success / item.value) * 100).toFixed(1)),
          x: curX,
          y: curY,
          w: remW,
          h: Math.min(100 - curY, h)
        });
        curY += h;
        remH = Math.max(0, remH - h);
      }
      remVal = Math.max(1, remVal - item.value);
    });

    return result;
  }, [missions, hierarchy]);

  if (missions.length === 0 || tiles.length === 0) {
    return (
      <div className="h-[400px] flex items-center justify-center font-mono text-xs text-[#8798B3]">
        No records match the current filter selection.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Hierarchy Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-[#8798B3] uppercase">HIERARCHY:</span>
          <button
            onClick={() => setHierarchy('country-agency')}
            className={`px-2.5 py-1 rounded-lg border transition text-[11px] ${
              hierarchy === 'country-agency'
                ? 'bg-[#39D5F2]/20 border-[#39D5F2] text-white font-bold'
                : 'bg-white/5 border-white/10 text-[#8798B3] hover:text-white'
            }`}
          >
            Country → Agency
          </button>
          <button
            onClick={() => setHierarchy('country-vehicle')}
            className={`px-2.5 py-1 rounded-lg border transition text-[11px] ${
              hierarchy === 'country-vehicle'
                ? 'bg-[#39D5F2]/20 border-[#39D5F2] text-white font-bold'
                : 'bg-white/5 border-white/10 text-[#8798B3] hover:text-white'
            }`}
          >
            Country → Vehicle
          </button>
          <button
            onClick={() => setHierarchy('agency-vehicle')}
            className={`px-2.5 py-1 rounded-lg border transition text-[11px] ${
              hierarchy === 'agency-vehicle'
                ? 'bg-[#39D5F2]/20 border-[#39D5F2] text-white font-bold'
                : 'bg-white/5 border-white/10 text-[#8798B3] hover:text-white'
            }`}
          >
            Agency → Vehicle
          </button>
        </div>

        <span className="text-[10px] text-[#8798B3]">
          Tile Area Proportional to Launch Volume
        </span>
      </div>

      {/* Responsive Treemap Canvas (CSS Grid / Flex Layout) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 min-h-[380px]">
        {tiles.map((tile, i) => {
          // Color based on success rate
          const isHighSuccess = tile.successRate >= 95;
          const isMediumSuccess = tile.successRate >= 85 && tile.successRate < 95;

          return (
            <div
              key={i}
              className={`p-3 rounded-xl border transition-all cursor-pointer flex flex-col justify-between hover:scale-[1.02] ${
                isHighSuccess 
                  ? 'bg-gradient-to-br from-[#10B981]/20 to-[#0A1222] border-[#10B981]/30 hover:border-[#10B981]' 
                  : isMediumSuccess 
                  ? 'bg-gradient-to-br from-[#39D5F2]/20 to-[#0A1222] border-[#39D5F2]/30 hover:border-[#39D5F2]' 
                  : 'bg-gradient-to-br from-[#F43F5E]/20 to-[#0A1222] border-[#F43F5E]/30 hover:border-[#F43F5E]'
              }`}
              onMouseEnter={() => setHoveredTile(tile)}
              onMouseLeave={() => setHoveredTile(null)}
            >
              <div>
                <span className="text-[9px] font-mono text-[#8798B3] uppercase block truncate">
                  {tile.parent}
                </span>
                <span className="text-xs font-bold text-white block truncate" title={tile.name}>
                  {tile.name}
                </span>
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono pt-2 border-t border-white/5">
                <span className="text-white font-bold">{tile.value.toLocaleString()} fl</span>
                <span className={`text-[10px] font-bold ${
                  isHighSuccess ? 'text-[#10B981]' : isMediumSuccess ? 'text-[#39D5F2]' : 'text-[#F43F5E]'
                }`}>
                  {tile.successRate}% SR
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Hover Card */}
      {hoveredTile && (
        <div className="p-3 rounded-xl bg-[#0A1222] border border-[#39D5F2]/40 text-xs font-mono space-y-1 shadow-xl">
          <div className="font-bold text-[#39D5F2] border-b border-white/10 pb-1 flex justify-between gap-4">
            <span>{hoveredTile.parent} → {hoveredTile.name}</span>
            <span className="text-white">{hoveredTile.value.toLocaleString()} Launches</span>
          </div>
          <div className="flex justify-between text-[11px] text-[#8798B3] pt-0.5">
            <span>Successful Flights:</span>
            <span className="text-[#10B981] font-bold">{hoveredTile.success} ({hoveredTile.successRate}%)</span>
          </div>
        </div>
      )}
    </div>
  );
};
