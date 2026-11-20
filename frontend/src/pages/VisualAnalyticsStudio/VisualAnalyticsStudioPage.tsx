import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  LineChart as LineChartIcon, 
  BarChart2, 
  AreaChart as AreaChartIcon, 
  Layers, 
  ScatterChart as ScatterIcon, 
  BarChart3, 
  Grid, 
  LayoutGrid, 
  CircleDot, 
  Box,
  Download, 
  RotateCcw, 
  Sparkles, 
  Filter, 
  SlidersHorizontal,
  FileSpreadsheet,
  FileImage,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { 
  CleanedMissionRecord, 
  FilterState, 
  StudioChartType, 
  StudioConfig, 
  StudioFilterState, 
  StudioSummaryStats 
} from '../../types';
import { loadCleanedSpaceMissions, exportRecordsToCSV } from '../../services/dataService';
import { StudioSummaryKPIs } from './components/StudioSummaryKPIs';
import { StudioFilterPanel } from './components/StudioFilterPanel';
import { StudioDynamicInsights } from './components/StudioDynamicInsights';

// Charts
import { LineChartStudio } from './components/LineChartStudio';
import { BarChartStudio } from './components/BarChartStudio';
import { AreaChartStudio } from './components/AreaChartStudio';
import { StackedBarChartStudio } from './components/StackedBarChartStudio';
import { ScatterPlotStudio } from './components/ScatterPlotStudio';
import { HistogramStudio } from './components/HistogramStudio';
import { HeatmapStudio } from './components/HeatmapStudio';
import { TreemapStudio } from './components/TreemapStudio';
import { BubbleChartStudio } from './components/BubbleChartStudio';
import { BoxPlotStudio } from './components/BoxPlotStudio';

interface VisualAnalyticsStudioPageProps {
  filters?: FilterState;
}

const CHART_TYPES: Array<{
  id: StudioChartType;
  name: string;
  category: string;
  icon: any;
  description: string;
}> = [
  {
    id: 'line',
    name: 'Line Chart',
    category: 'Temporal Trends',
    icon: LineChartIcon,
    description: 'Track launch volume, success cadence, and multi-series growth trajectories over time.'
  },
  {
    id: 'bar',
    name: 'Bar Chart',
    category: 'Categorical Comparison',
    icon: BarChart2,
    description: 'Compare volume, success rate, and payload mass across countries, spaceports, and vehicles.'
  },
  {
    id: 'area',
    name: 'Area Chart',
    category: 'Volume & Growth',
    icon: AreaChartIcon,
    description: 'Analyze annual flight operations and cumulative historical orbital growth curves.'
  },
  {
    id: 'stacked-bar',
    name: 'Stacked Bar',
    category: 'Outcome Proportions',
    icon: Layers,
    description: 'Deconstruct mission outcomes (Success vs Failure) across nations, decades, and boosters.'
  },
  {
    id: 'scatter',
    name: 'Scatter Plot',
    category: 'Bivariate Correlation',
    icon: ScatterIcon,
    description: 'Examine relationships between continuous variables (Payload mass, Apogee, Inclination, Year).'
  },
  {
    id: 'histogram',
    name: 'Histogram',
    category: 'Value Distribution',
    icon: BarChart3,
    description: 'Inspect frequency distributions, variance, mean, and median for continuous aerospace metrics.'
  },
  {
    id: 'heatmap',
    name: 'Heatmap Matrix',
    category: 'Cross-Tabulation',
    icon: Grid,
    description: 'Discover launch concentration patterns across 2D categorical intersections.'
  },
  {
    id: 'treemap',
    name: 'Treemap',
    category: 'Hierarchical Proportions',
    icon: LayoutGrid,
    description: 'Visualize nested proportional shares across Country → Agency → Booster hierarchies.'
  },
  {
    id: 'bubble',
    name: 'Bubble Chart',
    category: 'Multivariate Analysis',
    icon: CircleDot,
    description: 'Evaluate 4 simultaneous flight attributes (X, Y, Bubble Radius, Color Category).'
  },
  {
    id: 'boxplot',
    name: 'Box Plot',
    category: 'Quartiles & Outliers',
    icon: Box,
    description: 'Five-number summary distribution (Min, Q1, Median, Q3, Max whiskers, and outlier detection).'
  }
];

export const VisualAnalyticsStudioPage: React.FC<VisualAnalyticsStudioPageProps> = () => {
  const [missions, setMissions] = useState<CleanedMissionRecord[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Selected Visualization
  const [activeChartType, setActiveChartType] = useState<StudioChartType>('line');

  // Interactive Chart Configuration
  const [chartConfig, setChartConfig] = useState<StudioConfig>({
    chartType: 'line',
    dimension: 'country',
    metric: 'count',
    sortOrder: 'desc',
    topN: 12,
    binCount: 15,
    showDataLabels: true
  });

  // Global Studio Filters
  const initialStudioFilters: StudioFilterState = {
    yearRange: [1957, 2026],
    selectedCountry: 'All',
    selectedAgency: 'All',
    selectedVehicle: 'All',
    selectedSite: 'All',
    selectedOutcome: 'All',
    selectedClass: 'All',
    searchQuery: ''
  };

  const [studioFilters, setStudioFilters] = useState<StudioFilterState>(initialStudioFilters);
  const chartContainerRef = useRef<HTMLDivElement>(null);

  // 1. Fetch real dataset on mount
  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      try {
        setIsLoading(true);
        const data = await loadCleanedSpaceMissions();
        if (isMounted) {
          setMissions(data);
          setIsLoading(false);
        }
      } catch (err: any) {
        if (isMounted) {
          setLoadError(err.message || 'Failed to load space missions dataset');
          setIsLoading(false);
        }
      }
    }
    loadData();
    return () => {
      isMounted = false;
    };
  }, []);

  // Filter options derived from real dataset
  const { countries, agencies, vehicles, sites } = useMemo(() => {
    const cSet = new Set<string>();
    const aSet = new Set<string>();
    const vSet = new Set<string>();
    const sSet = new Set<string>();

    missions.forEach(m => {
      if (m.launch_country) cSet.add(m.launch_country);
      if (m.agency) aSet.add(m.agency);
      if (m.launch_vehicle) vSet.add(m.launch_vehicle);
      if (m.launch_site) sSet.add(m.launch_site);
    });

    return {
      countries: Array.from(cSet).sort(),
      agencies: Array.from(aSet).sort(),
      vehicles: Array.from(vSet).sort(),
      sites: Array.from(sSet).sort()
    };
  }, [missions]);

  // Active Filter Count
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (studioFilters.searchQuery.trim() !== '') count++;
    if (studioFilters.yearRange[0] !== 1957 || studioFilters.yearRange[1] !== 2026) count++;
    if (studioFilters.selectedCountry !== 'All') count++;
    if (studioFilters.selectedAgency !== 'All') count++;
    if (studioFilters.selectedVehicle !== 'All') count++;
    if (studioFilters.selectedSite !== 'All') count++;
    if (studioFilters.selectedOutcome !== 'All') count++;
    if (studioFilters.selectedClass !== 'All') count++;
    return count;
  }, [studioFilters]);

  // Apply filters dynamically
  const filteredMissions = useMemo(() => {
    return missions.filter(m => {
      // Year range
      if (m.year < studioFilters.yearRange[0] || m.year > studioFilters.yearRange[1]) return false;

      // Country
      if (studioFilters.selectedCountry !== 'All') {
        if (m.launch_country !== studioFilters.selectedCountry && m.site_country !== studioFilters.selectedCountry) {
          return false;
        }
      }

      // Agency
      if (studioFilters.selectedAgency !== 'All' && m.agency !== studioFilters.selectedAgency) {
        return false;
      }

      // Vehicle
      if (studioFilters.selectedVehicle !== 'All' && m.launch_vehicle !== studioFilters.selectedVehicle) {
        return false;
      }

      // Site
      if (studioFilters.selectedSite !== 'All' && m.launch_site !== studioFilters.selectedSite) {
        return false;
      }

      // Outcome
      if (studioFilters.selectedOutcome !== 'All' && m.outcome !== studioFilters.selectedOutcome) {
        return false;
      }

      // Launch class
      if (studioFilters.selectedClass !== 'All' && m.launch_class !== studioFilters.selectedClass) {
        return false;
      }

      // Search query
      if (studioFilters.searchQuery.trim() !== '') {
        const q = studioFilters.searchQuery.toLowerCase();
        const matches = 
          (m.mission && m.mission.toLowerCase().includes(q)) ||
          (m.flight && m.flight.toLowerCase().includes(q)) ||
          m.launch_vehicle.toLowerCase().includes(q) ||
          m.agency.toLowerCase().includes(q) ||
          m.launch_site.toLowerCase().includes(q) ||
          m.launch_country.toLowerCase().includes(q);
        if (!matches) return false;
      }

      return true;
    });
  }, [missions, studioFilters]);

  // Compute summary stats dynamically
  const summaryStats = useMemo<StudioSummaryStats>(() => {
    const total = filteredMissions.length;
    if (total === 0) {
      return {
        totalLaunches: 0,
        successfulLaunches: 0,
        failedLaunches: 0,
        successRate: 0,
        countriesCount: 0,
        agenciesCount: 0,
        vehiclesCount: 0,
        sitesCount: 0,
        totalMassT: 0,
        maxMassT: 0,
        yearMin: 1957,
        yearMax: 2026
      };
    }

    let successes = 0;
    let totalMass = 0;
    let maxMass = 0;
    const cSet = new Set<string>();
    const aSet = new Set<string>();
    const vSet = new Set<string>();
    const sSet = new Set<string>();
    const years = filteredMissions.map(m => m.year);

    filteredMissions.forEach(m => {
      if (m.outcome === 'Success') successes++;
      if (m.payload_mass_t && !isNaN(m.payload_mass_t)) {
        totalMass += m.payload_mass_t;
        if (m.payload_mass_t > maxMass) maxMass = m.payload_mass_t;
      }
      if (m.launch_country) cSet.add(m.launch_country);
      if (m.agency) aSet.add(m.agency);
      if (m.launch_vehicle) vSet.add(m.launch_vehicle);
      if (m.launch_site) sSet.add(m.launch_site);
    });

    return {
      totalLaunches: total,
      successfulLaunches: successes,
      failedLaunches: total - successes,
      successRate: Number(((successes / total) * 100).toFixed(1)),
      countriesCount: cSet.size,
      agenciesCount: aSet.size,
      vehiclesCount: vSet.size,
      sitesCount: sSet.size,
      totalMassT: Number(totalMass.toFixed(1)),
      maxMassT: Number(maxMass.toFixed(2)),
      yearMin: Math.min(...years),
      yearMax: Math.max(...years)
    };
  }, [filteredMissions]);

  // Export Filtered CSV Handler
  const handleExportCSV = () => {
    if (filteredMissions.length === 0) return;
    const csvContent = exportRecordsToCSV(filteredMissions);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `GSI_OS_Filtered_Data_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Export Chart Image (SVG Serialization to PNG/SVG)
  const handleExportChart = () => {
    if (!chartContainerRef.current) return;
    const svgElem = chartContainerRef.current.querySelector('svg');
    if (!svgElem) {
      alert('Unable to capture chart graphic from active view.');
      return;
    }

    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgElem);
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `GSI_OS_${activeChartType.toUpperCase()}_Chart.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleFilterUpdate = (updated: Partial<StudioFilterState>) => {
    setStudioFilters(prev => ({ ...prev, ...updated }));
  };

  const handleResetAllFilters = () => {
    setStudioFilters(initialStudioFilters);
  };

  const activeChartMeta = CHART_TYPES.find(c => c.id === activeChartType) || CHART_TYPES[0];

  if (isLoading) {
    return (
      <div className="min-h-[500px] flex flex-col items-center justify-center space-y-4 font-mono text-xs">
        <Loader2 className="w-8 h-8 text-[#39D5F2] animate-spin" />
        <div className="text-white font-semibold tracking-wider">
          INITIALIZING VISUAL ANALYTICS STUDIO & CANONICAL DATA ENGINE...
        </div>
        <div className="text-[#8798B3] text-[11px]">
          Ingesting 7,430 verified orbital flight records
        </div>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="p-6 rounded-2xl bg-[#0A1222] border border-[#F43F5E]/40 space-y-3 font-mono text-xs">
        <div className="flex items-center gap-2 text-[#F43F5E] font-bold">
          <AlertCircle className="w-5 h-5" />
          <span>DATASET CONNECTION ERROR</span>
        </div>
        <p className="text-[#8798B3]">{loadError}</p>
        <button
          onClick={() => window.location.reload()}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#F43F5E]/15 border border-[#F43F5E]/30 text-white hover:bg-[#F43F5E]/25 transition"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>RETRY TELEMETRY LINK</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn pb-16">
      {/* 1. Header Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-[#101B2D] via-[#0A1222] to-[#101B2D] border border-[#39D5F2]/25 space-y-4 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-[#39D5F2]/10 border border-[#39D5F2]/30 text-[#39D5F2]">
                <Sparkles className="w-4 h-4" />
              </span>
              <span className="text-[11px] font-mono font-semibold text-[#39D5F2] tracking-wider uppercase">
                TABLEAU-STYLE MULTIDIMENSIONAL EXPLORER
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 text-[#10B981] text-[11px] font-mono font-medium">
                10 ACTIVE VISUALIZATIONS
              </span>
            </div>
            <h1 className="text-2xl font-display font-bold text-white tracking-wide">
              VISUAL ANALYTICS STUDIO
            </h1>
            <p className="text-xs text-[#8798B3] max-w-3xl leading-relaxed">
              Interactive data exploration workspace for the Global Space Missions dataset. Switch between 10 visualization types, apply cross-filtering, inspect distributions, and uncover complex aerospace trends in real time.
            </p>
          </div>

          {/* Export & Reset Actions */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={handleExportCSV}
              className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-mono text-xs font-semibold tracking-wider transition flex items-center gap-2"
              title="Download currently filtered records as CSV"
            >
              <FileSpreadsheet className="w-4 h-4 text-[#10B981]" />
              <span>EXPORT CSV</span>
            </button>
            <button
              onClick={handleExportChart}
              className="px-3.5 py-2 rounded-xl bg-[#39D5F2]/15 hover:bg-[#39D5F2]/25 border border-[#39D5F2]/40 text-[#39D5F2] hover:text-white font-mono text-xs font-semibold tracking-wider transition flex items-center gap-2 shadow-lg"
              title="Download active chart as vector SVG image"
            >
              <FileImage className="w-4 h-4" />
              <span>EXPORT CHART</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Analytical Summary KPIs */}
      <StudioSummaryKPIs 
        stats={summaryStats} 
        totalDatasetCount={missions.length} 
      />

      {/* 3. Global Filters Panel */}
      <StudioFilterPanel
        filters={studioFilters}
        onFilterChange={handleFilterUpdate}
        onResetFilters={handleResetAllFilters}
        availableCountries={countries}
        availableAgencies={agencies}
        availableVehicles={vehicles}
        availableSites={sites}
        activeFilterCount={activeFilterCount}
      />

      {/* 4. Tableau-Style Visualization Type Selector (10 Chart Types) */}
      <div className="space-panel p-4 rounded-2xl border border-white/10 bg-[#0A1222]/90 space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-white/10">
          <span className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#39D5F2]" />
            SELECT VISUALIZATION ARCHITECTURE
          </span>
          <span className="text-[10px] font-mono text-[#8798B3]">
            CURRENT: <strong className="text-[#39D5F2]">{activeChartMeta.name.toUpperCase()}</strong>
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 xl:grid-cols-10 gap-2">
          {CHART_TYPES.map(chart => {
            const Icon = chart.icon;
            const isSelected = activeChartType === chart.id;

            return (
              <button
                key={chart.id}
                onClick={() => {
                  setActiveChartType(chart.id);
                  setChartConfig(prev => ({ ...prev, chartType: chart.id }));
                }}
                className={`p-2.5 rounded-xl border text-center transition-all flex flex-col items-center justify-center gap-1.5 group ${
                  isSelected
                    ? 'bg-[#39D5F2]/20 border-[#39D5F2] text-white shadow-lg shadow-[#39D5F2]/10 scale-105'
                    : 'bg-[#101B2D]/60 border-white/5 text-[#8798B3] hover:text-white hover:border-white/20 hover:bg-[#101B2D]'
                }`}
                title={chart.description}
              >
                <Icon className={`w-5 h-5 transition ${isSelected ? 'text-[#39D5F2]' : 'text-[#8798B3] group-hover:text-white'}`} />
                <span className="text-[11px] font-mono font-bold tracking-tight block truncate w-full">
                  {chart.name}
                </span>
                <span className="text-[8px] font-mono text-[#8798B3] truncate hidden xl:block">
                  {chart.category.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 5. Main Chart Canvas Workspace */}
      <div 
        ref={chartContainerRef}
        className="space-panel p-6 rounded-2xl border border-white/10 bg-[#0A1222] space-y-4 shadow-2xl relative"
      >
        {/* Workspace Chart Title & Description */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              <h3 className="text-base font-display font-bold text-white tracking-wide">
                {activeChartMeta.name.toUpperCase()} — {activeChartMeta.category.toUpperCase()}
              </h3>
            </div>
            <p className="text-xs text-[#8798B3] mt-0.5">
              {activeChartMeta.description}
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#8798B3]">
            <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white">
              {filteredMissions.length.toLocaleString()} Records Rendered
            </span>
          </div>
        </div>

        {/* Dynamic Render of Selected Chart */}
        <div className="pt-2">
          {activeChartType === 'line' && (
            <LineChartStudio missions={filteredMissions} config={chartConfig} />
          )}

          {activeChartType === 'bar' && (
            <BarChartStudio missions={filteredMissions} config={chartConfig} />
          )}

          {activeChartType === 'area' && (
            <AreaChartStudio missions={filteredMissions} config={chartConfig} />
          )}

          {activeChartType === 'stacked-bar' && (
            <StackedBarChartStudio missions={filteredMissions} config={chartConfig} />
          )}

          {activeChartType === 'scatter' && (
            <ScatterPlotStudio missions={filteredMissions} config={chartConfig} />
          )}

          {activeChartType === 'histogram' && (
            <HistogramStudio missions={filteredMissions} config={chartConfig} />
          )}

          {activeChartType === 'heatmap' && (
            <HeatmapStudio missions={filteredMissions} config={chartConfig} />
          )}

          {activeChartType === 'treemap' && (
            <TreemapStudio missions={filteredMissions} config={chartConfig} />
          )}

          {activeChartType === 'bubble' && (
            <BubbleChartStudio missions={filteredMissions} config={chartConfig} />
          )}

          {activeChartType === 'boxplot' && (
            <BoxPlotStudio missions={filteredMissions} config={chartConfig} />
          )}
        </div>
      </div>

      {/* 6. Dynamic Analytical Insights Panel */}
      <StudioDynamicInsights missions={filteredMissions} />
    </div>
  );
};
