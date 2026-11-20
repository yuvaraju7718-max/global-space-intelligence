import React, { useState, useMemo } from 'react';
import { CleanedMissionRecord, StudioConfig } from '../../../types';

interface HeatmapStudioProps {
  missions: CleanedMissionRecord[];
  config: StudioConfig;
}

export const HeatmapStudio: React.FC<HeatmapStudioProps> = ({ missions, config }) => {
  const [rowType, setRowType] = useState<'country' | 'site' | 'agency'>('country');
  const [colType, setColType] = useState<'decade' | 'class'>('decade');
  const [hoveredCell, setHoveredCell] = useState<any | null>(null);

  const { rows, cols, matrix, maxCount } = useMemo(() => {
    if (missions.length === 0) {
      return { rows: [], cols: [], matrix: {}, maxCount: 1 };
    }

    // Determine row keys (Top 10 by total frequency)
    const rowFrequency: Record<string, number> = {};
    missions.forEach(m => {
      let rKey = m.launch_country || 'Unknown';
      if (rowType === 'site') rKey = m.launch_site || 'Unknown';
      else if (rowType === 'agency') rKey = m.agency || 'Unknown';
      rowFrequency[rKey] = (rowFrequency[rKey] || 0) + 1;
    });

    const topRows = Object.entries(rowFrequency)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(entry => entry[0]);

    // Determine column keys
    let colKeys: string[] = [];
    if (colType === 'decade') {
      const decadesSet = new Set<string>();
      missions.forEach(m => {
        const dec = `${Math.floor(m.year / 10) * 10}s`;
        decadesSet.add(dec);
      });
      colKeys = Array.from(decadesSet).sort();
    } else {
      colKeys = ['Orbital', 'Deep space'];
    }

    // Populate matrix
    const grid: Record<string, Record<string, number>> = {};
    topRows.forEach(r => {
      grid[r] = {};
      colKeys.forEach(c => {
        grid[r][c] = 0;
      });
    });

    let peak = 0;
    missions.forEach(m => {
      let rKey = m.launch_country || 'Unknown';
      if (rowType === 'site') rKey = m.launch_site || 'Unknown';
      else if (rowType === 'agency') rKey = m.agency || 'Unknown';

      if (grid[rKey]) {
        let cKey = colType === 'decade' ? `${Math.floor(m.year / 10) * 10}s` : m.launch_class;
        if (grid[rKey][cKey] !== undefined) {
          grid[rKey][cKey]++;
          if (grid[rKey][cKey] > peak) peak = grid[rKey][cKey];
        }
      }
    });

    return {
      rows: topRows,
      cols: colKeys,
      matrix: grid,
      maxCount: peak > 0 ? peak : 1
    };
  }, [missions, rowType, colType]);

  const getCellColor = (count: number) => {
    if (count === 0) return 'rgba(255, 255, 255, 0.02)';
    const intensity = Math.min(1, Math.max(0.15, count / maxCount));
    // Interpolate from deep navy/cyan to vibrant teal
    return `rgba(57, 213, 242, ${intensity.toFixed(2)})`;
  };

  if (missions.length === 0 || rows.length === 0) {
    return (
      <div className="h-[400px] flex items-center justify-center font-mono text-xs text-[#8798B3]">
        No records available for the selected matrix configuration.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Configuration Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-[#8798B3] uppercase">ROWS:</span>
          {(['country', 'site', 'agency'] as const).map(t => (
            <button
              key={t}
              onClick={() => setRowType(t)}
              className={`px-2.5 py-1 rounded-lg border uppercase transition text-[11px] ${
                rowType === t
                  ? 'bg-[#39D5F2]/20 border-[#39D5F2] text-white font-bold'
                  : 'bg-white/5 border-white/10 text-[#8798B3] hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] text-[#8798B3] uppercase">COLUMNS:</span>
          <button
            onClick={() => setColType('decade')}
            className={`px-2.5 py-1 rounded-lg border transition text-[11px] ${
              colType === 'decade'
                ? 'bg-white/10 border-white/30 text-white font-bold'
                : 'text-[#8798B3] border-transparent hover:text-white'
            }`}
          >
            Decades (1950s–2020s)
          </button>
          <button
            onClick={() => setColType('class')}
            className={`px-2.5 py-1 rounded-lg border transition text-[11px] ${
              colType === 'class'
                ? 'bg-white/10 border-white/30 text-white font-bold'
                : 'text-[#8798B3] border-transparent hover:text-white'
            }`}
          >
            Mission Class
          </button>
        </div>
      </div>

      {/* Matrix Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left font-mono text-xs border-collapse">
          <thead>
            <tr>
              <th className="p-2.5 text-[#8798B3] uppercase text-[10px] border-b border-white/10">
                {rowType.toUpperCase()}
              </th>
              {cols.map(c => (
                <th key={c} className="p-2.5 text-center text-[#39D5F2] uppercase text-[10px] border-b border-white/10">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {rows.map(r => (
              <tr key={r} className="hover:bg-white/5 transition">
                <td className="p-2.5 font-bold text-white max-w-[160px] truncate" title={r}>
                  {r}
                </td>
                {cols.map(c => {
                  const val = matrix[r]?.[c] || 0;
                  const bg = getCellColor(val);
                  return (
                    <td
                      key={c}
                      className="p-2.5 text-center cursor-pointer transition-all hover:scale-105"
                      style={{ backgroundColor: bg }}
                      onMouseEnter={() => setHoveredCell({ row: r, col: c, count: val })}
                      onMouseLeave={() => setHoveredCell(null)}
                    >
                      <span className={`font-bold text-[11px] ${val > 0 ? 'text-white' : 'text-white/20'}`}>
                        {val > 0 ? val.toLocaleString() : '·'}
                      </span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Heatmap Legend Bar */}
      <div className="flex items-center justify-between text-[10px] font-mono text-[#8798B3] pt-2 border-t border-white/5">
        <span>Cell Value: Total Launch Count</span>
        <div className="flex items-center gap-2">
          <span>0</span>
          <div className="w-32 h-2.5 rounded bg-gradient-to-r from-[#0A1222] via-[#39D5F2]/40 to-[#39D5F2]" />
          <span>{maxCount.toLocaleString()} flights</span>
        </div>
      </div>

      {/* Hover Card */}
      {hoveredCell && (
        <div className="p-3 rounded-xl bg-[#0A1222] border border-[#39D5F2]/40 text-xs font-mono space-y-1 shadow-xl">
          <div className="font-bold text-[#39D5F2] border-b border-white/10 pb-1 flex justify-between gap-4">
            <span>{hoveredCell.row} × {hoveredCell.col}</span>
            <span className="text-white">{hoveredCell.count.toLocaleString()} Launches</span>
          </div>
          <div className="text-[11px] text-[#8798B3]">
            Intensity: {((hoveredCell.count / maxCount) * 100).toFixed(1)}% of peak cell
          </div>
        </div>
      )}
    </div>
  );
};
