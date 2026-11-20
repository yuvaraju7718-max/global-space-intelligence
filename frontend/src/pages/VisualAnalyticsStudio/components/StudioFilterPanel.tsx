import React from 'react';
import { 
  Filter, 
  RotateCcw, 
  Search, 
  Calendar, 
  Globe2, 
  Building2, 
  Rocket, 
  MapPin, 
  SlidersHorizontal 
} from 'lucide-react';
import { StudioFilterState } from '../../../types';

interface StudioFilterPanelProps {
  filters: StudioFilterState;
  onFilterChange: (updated: Partial<StudioFilterState>) => void;
  onResetFilters: () => void;
  availableCountries: string[];
  availableAgencies: string[];
  availableVehicles: string[];
  availableSites: string[];
  activeFilterCount: number;
}

export const StudioFilterPanel: React.FC<StudioFilterPanelProps> = ({
  filters,
  onFilterChange,
  onResetFilters,
  availableCountries,
  availableAgencies,
  availableVehicles,
  availableSites,
  activeFilterCount
}) => {
  return (
    <div className="space-panel p-4 rounded-2xl border border-white/10 bg-[#0A1222]/95 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-[#39D5F2]" />
          <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
            STUDIO GLOBAL DATA FILTERS
          </span>
          {activeFilterCount > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-[#39D5F2]/20 border border-[#39D5F2]/40 text-[#39D5F2] text-[10px] font-mono font-bold">
              {activeFilterCount} ACTIVE
            </span>
          )}
        </div>
        <button
          onClick={onResetFilters}
          disabled={activeFilterCount === 0}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono text-[#8798B3] hover:text-white hover:bg-white/5 border border-white/10 transition disabled:opacity-40 disabled:pointer-events-none"
        >
          <RotateCcw className="w-3 h-3" />
          <span>RESET ALL</span>
        </button>
      </div>

      {/* Filter Controls Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-3 text-xs font-mono">
        {/* 1. Global Search */}
        <div className="space-y-1 sm:col-span-2 xl:col-span-2">
          <label className="text-[10px] text-[#8798B3] uppercase flex items-center gap-1">
            <Search className="w-3 h-3 text-[#39D5F2]" />
            <span>Search Missions / Payloads</span>
          </label>
          <div className="relative">
            <input
              type="text"
              value={filters.searchQuery}
              onChange={(e) => onFilterChange({ searchQuery: e.target.value })}
              placeholder="e.g. Apollo, Falcon, Starlink..."
              className="w-full bg-[#101B2D] border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white placeholder-[#8798B3]/50 focus:outline-none focus:border-[#39D5F2]"
            />
            {filters.searchQuery && (
              <button
                onClick={() => onFilterChange({ searchQuery: '' })}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-[#8798B3] hover:text-white"
              >
                ×
              </button>
            )}
          </div>
        </div>

        {/* 2. Year Range */}
        <div className="space-y-1 sm:col-span-2 xl:col-span-2">
          <div className="flex justify-between text-[10px] text-[#8798B3] uppercase">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3 text-[#39D5F2]" />
              <span>Epoch:</span>
            </span>
            <span className="text-[#39D5F2] font-bold">
              {filters.yearRange[0]} – {filters.yearRange[1]}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="range"
              min="1957"
              max="2026"
              value={filters.yearRange[0]}
              onChange={(e) => {
                const start = parseInt(e.target.value);
                onFilterChange({ yearRange: [Math.min(start, filters.yearRange[1]), filters.yearRange[1]] });
              }}
              className="accent-[#39D5F2]"
              title={`Start Year: ${filters.yearRange[0]}`}
            />
            <input
              type="range"
              min="1957"
              max="2026"
              value={filters.yearRange[1]}
              onChange={(e) => {
                const end = parseInt(e.target.value);
                onFilterChange({ yearRange: [filters.yearRange[0], Math.max(end, filters.yearRange[0])] });
              }}
              className="accent-[#39D5F2]"
              title={`End Year: ${filters.yearRange[1]}`}
            />
          </div>
        </div>

        {/* 3. Country Filter */}
        <div className="space-y-1">
          <label className="text-[10px] text-[#8798B3] uppercase flex items-center gap-1">
            <Globe2 className="w-3 h-3 text-[#39D5F2]" />
            <span>Country</span>
          </label>
          <select
            value={filters.selectedCountry}
            onChange={(e) => onFilterChange({ selectedCountry: e.target.value })}
            className="w-full bg-[#101B2D] border border-white/10 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#39D5F2]"
          >
            <option value="All">All Nations</option>
            {availableCountries.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* 4. Agency Filter */}
        <div className="space-y-1">
          <label className="text-[10px] text-[#8798B3] uppercase flex items-center gap-1">
            <Building2 className="w-3 h-3 text-[#39D5F2]" />
            <span>Agency</span>
          </label>
          <select
            value={filters.selectedAgency}
            onChange={(e) => onFilterChange({ selectedAgency: e.target.value })}
            className="w-full bg-[#101B2D] border border-white/10 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#39D5F2]"
          >
            <option value="All">All Agencies</option>
            {availableAgencies.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </div>

        {/* 5. Launch Vehicle Filter */}
        <div className="space-y-1">
          <label className="text-[10px] text-[#8798B3] uppercase flex items-center gap-1">
            <Rocket className="w-3 h-3 text-[#39D5F2]" />
            <span>Vehicle</span>
          </label>
          <select
            value={filters.selectedVehicle}
            onChange={(e) => onFilterChange({ selectedVehicle: e.target.value })}
            className="w-full bg-[#101B2D] border border-white/10 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#39D5F2]"
          >
            <option value="All">All Boosters</option>
            {availableVehicles.map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
        </div>

        {/* 6. Outcome Filter */}
        <div className="space-y-1">
          <label className="text-[10px] text-[#8798B3] uppercase flex items-center gap-1">
            <SlidersHorizontal className="w-3 h-3 text-[#39D5F2]" />
            <span>Outcome</span>
          </label>
          <select
            value={filters.selectedOutcome}
            onChange={(e) => onFilterChange({ selectedOutcome: e.target.value })}
            className="w-full bg-[#101B2D] border border-white/10 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#39D5F2]"
          >
            <option value="All">All Outcomes</option>
            <option value="Success">Success Only</option>
            <option value="Failure">Failure Only</option>
          </select>
        </div>
      </div>
    </div>
  );
};
