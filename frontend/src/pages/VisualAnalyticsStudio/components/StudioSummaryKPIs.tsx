import React from 'react';
import { 
  Rocket, 
  CheckCircle2, 
  XCircle, 
  Percent, 
  Globe2, 
  Layers, 
  Weight, 
  Calendar 
} from 'lucide-react';
import { StudioSummaryStats } from '../../../types';

interface StudioSummaryKPIsProps {
  stats: StudioSummaryStats;
  totalDatasetCount: number;
}

export const StudioSummaryKPIs: React.FC<StudioSummaryKPIsProps> = ({ stats, totalDatasetCount }) => {
  const isFiltered = stats.totalLaunches !== totalDatasetCount;
  const filteredPercentage = ((stats.totalLaunches / (totalDatasetCount || 1)) * 100).toFixed(1);

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3.5">
      {/* 1. Total Launches */}
      <div className="space-panel p-3.5 rounded-xl border border-white/10 bg-[#0A1222]/90 relative overflow-hidden group">
        <div className="flex items-center justify-between text-[#8798B3] mb-1.5">
          <span className="text-[10px] font-mono uppercase tracking-wider font-semibold">FILTERED FLIGHTS</span>
          <Rocket className="w-4 h-4 text-[#39D5F2]" />
        </div>
        <div className="text-xl font-display font-bold text-white tracking-tight">
          {stats.totalLaunches.toLocaleString()}
        </div>
        <div className="text-[10px] font-mono text-[#8798B3] mt-1 flex items-center justify-between">
          <span>{isFiltered ? `${filteredPercentage}% of catalog` : 'Complete catalog'}</span>
          <span className="text-[#39D5F2]">{stats.yearMin}–{stats.yearMax}</span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#39D5F2] to-transparent opacity-70" />
      </div>

      {/* 2. Success Count */}
      <div className="space-panel p-3.5 rounded-xl border border-white/10 bg-[#0A1222]/90 relative overflow-hidden group">
        <div className="flex items-center justify-between text-[#8798B3] mb-1.5">
          <span className="text-[10px] font-mono uppercase tracking-wider font-semibold">SUCCESSFUL</span>
          <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
        </div>
        <div className="text-xl font-display font-bold text-[#10B981] tracking-tight">
          {stats.successfulLaunches.toLocaleString()}
        </div>
        <div className="text-[10px] font-mono text-[#8798B3] mt-1">
          Nominal orbital insertions
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#10B981] to-transparent opacity-70" />
      </div>

      {/* 3. Failure Count */}
      <div className="space-panel p-3.5 rounded-xl border border-white/10 bg-[#0A1222]/90 relative overflow-hidden group">
        <div className="flex items-center justify-between text-[#8798B3] mb-1.5">
          <span className="text-[10px] font-mono uppercase tracking-wider font-semibold">FAILED</span>
          <XCircle className="w-4 h-4 text-[#F43F5E]" />
        </div>
        <div className="text-xl font-display font-bold text-[#F43F5E] tracking-tight">
          {stats.failedLaunches.toLocaleString()}
        </div>
        <div className="text-[10px] font-mono text-[#8798B3] mt-1">
          Launch / insertion anomalies
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#F43F5E] to-transparent opacity-70" />
      </div>

      {/* 4. Success Rate */}
      <div className="space-panel p-3.5 rounded-xl border border-white/10 bg-[#0A1222]/90 relative overflow-hidden group">
        <div className="flex items-center justify-between text-[#8798B3] mb-1.5">
          <span className="text-[10px] font-mono uppercase tracking-wider font-semibold">SUCCESS RATE</span>
          <Percent className="w-4 h-4 text-[#39D5F2]" />
        </div>
        <div className="text-xl font-display font-bold text-white tracking-tight">
          {stats.successRate}%
        </div>
        <div className="text-[10px] font-mono text-[#8798B3] mt-1">
          Historical reliability metric
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#39D5F2] to-transparent opacity-70" />
      </div>

      {/* 5. Sovereign Programs & Operators */}
      <div className="space-panel p-3.5 rounded-xl border border-white/10 bg-[#0A1222]/90 relative overflow-hidden group">
        <div className="flex items-center justify-between text-[#8798B3] mb-1.5">
          <span className="text-[10px] font-mono uppercase tracking-wider font-semibold">NATIONS & OPERATORS</span>
          <Globe2 className="w-4 h-4 text-[#648CFF]" />
        </div>
        <div className="text-xl font-display font-bold text-white tracking-tight">
          {stats.countriesCount} <span className="text-xs font-normal text-[#8798B3]">/ {stats.agenciesCount}</span>
        </div>
        <div className="text-[10px] font-mono text-[#8798B3] mt-1">
          Sovereign nations / entities
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#648CFF] to-transparent opacity-70" />
      </div>

      {/* 6. Active Vehicles & Mass */}
      <div className="space-panel p-3.5 rounded-xl border border-white/10 bg-[#0A1222]/90 relative overflow-hidden group">
        <div className="flex items-center justify-between text-[#8798B3] mb-1.5">
          <span className="text-[10px] font-mono uppercase tracking-wider font-semibold">VEHICLES & MASS</span>
          <Layers className="w-4 h-4 text-[#F59E0B]" />
        </div>
        <div className="text-xl font-display font-bold text-white tracking-tight">
          {stats.vehiclesCount} <span className="text-xs font-normal text-[#8798B3]">types</span>
        </div>
        <div className="text-[10px] font-mono text-[#8798B3] mt-1 truncate">
          {stats.totalMassT > 0 ? `${stats.totalMassT.toLocaleString()} t lifted` : 'Payload data'}
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#F59E0B] to-transparent opacity-70" />
      </div>
    </div>
  );
};
