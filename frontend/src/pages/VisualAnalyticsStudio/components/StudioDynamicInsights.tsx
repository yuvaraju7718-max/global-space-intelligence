import React, { useMemo } from 'react';
import { 
  Sparkles, 
  TrendingUp, 
  Award, 
  AlertTriangle, 
  Scale, 
  Calendar, 
  Compass,
  CheckCircle2,
  Rocket
} from 'lucide-react';
import { CleanedMissionRecord, StudioInsight } from '../../../types';

interface StudioDynamicInsightsProps {
  missions: CleanedMissionRecord[];
}

export const StudioDynamicInsights: React.FC<StudioDynamicInsightsProps> = ({ missions }) => {
  const insights = useMemo<StudioInsight[]>(() => {
    if (missions.length === 0) return [];

    const list: StudioInsight[] = [];

    // 1. Peak Launch Year
    const yearCounts: Record<number, number> = {};
    missions.forEach(m => {
      yearCounts[m.year] = (yearCounts[m.year] || 0) + 1;
    });
    const sortedYears = Object.entries(yearCounts).sort((a, b) => b[1] - a[1]);
    if (sortedYears.length > 0) {
      const [peakYear, peakCount] = sortedYears[0];
      const percentOfSubset = ((peakCount / missions.length) * 100).toFixed(1);
      list.push({
        type: 'peak',
        title: 'Historical Launch Cadence Peak',
        description: `Peak operational intensity occurred in ${peakYear} with ${peakCount.toLocaleString()} launches (${percentOfSubset}% of the active filtered subset).`,
        highlight: `${peakYear} (${peakCount} flights)`,
        sentiment: 'info'
      });
    }

    // 2. Sovereign Program Dominance
    const countryCounts: Record<string, number> = {};
    missions.forEach(m => {
      countryCounts[m.launch_country] = (countryCounts[m.launch_country] || 0) + 1;
    });
    const sortedCountries = Object.entries(countryCounts).sort((a, b) => b[1] - a[1]);
    if (sortedCountries.length > 0) {
      const [topCountry, topCount] = sortedCountries[0];
      const countryShare = ((topCount / missions.length) * 100).toFixed(1);
      list.push({
        type: 'dominant',
        title: 'Primary Sovereign Program',
        description: `${topCountry} commands the largest share of filtered flight operations with ${topCount.toLocaleString()} launches (${countryShare}% dominance).`,
        highlight: `${topCountry} (${countryShare}%)`,
        sentiment: 'positive'
      });
    }

    // 3. Most Flown Booster Family
    const vehicleCounts: Record<string, { total: number; success: number }> = {};
    missions.forEach(m => {
      if (!vehicleCounts[m.launch_vehicle]) {
        vehicleCounts[m.launch_vehicle] = { total: 0, success: 0 };
      }
      vehicleCounts[m.launch_vehicle].total++;
      if (m.outcome === 'Success') vehicleCounts[m.launch_vehicle].success++;
    });
    const sortedVehicles = Object.entries(vehicleCounts).sort((a, b) => b[1].total - a[1].total);
    if (sortedVehicles.length > 0) {
      const [topVehicle, vData] = sortedVehicles[0];
      const vSuccessRate = ((vData.success / vData.total) * 100).toFixed(1);
      list.push({
        type: 'dominant',
        title: 'Workhorse Booster Architecture',
        description: `${topVehicle} is the most frequently launched vehicle in this selection (${vData.total} flights) with a ${vSuccessRate}% success rate.`,
        highlight: `${topVehicle} (${vSuccessRate}% SR)`,
        sentiment: 'positive'
      });
    }

    // 4. Payload Mass Envelope
    const masses = missions
      .map(m => m.payload_mass_t)
      .filter((m): m is number => m !== null && !isNaN(m) && m > 0);
    if (masses.length > 0) {
      const maxMass = Math.max(...masses);
      const sumMass = masses.reduce((a, b) => a + b, 0);
      const avgMass = (sumMass / masses.length).toFixed(2);
      const heaviestMission = missions.find(m => m.payload_mass_t === maxMass);
      list.push({
        type: 'payload',
        title: 'Maximum Payload Mass Delivered',
        description: `Peak insertion envelope is ${maxMass.toLocaleString()} metric tonnes (${heaviestMission?.mission || 'Heavy Satellite'} via ${heaviestMission?.launch_vehicle || 'Booster'}). Average subset payload: ${avgMass} t.`,
        highlight: `${maxMass} tonnes`,
        sentiment: 'info'
      });
    }

    // 5. Reliability & Anomaly Profile
    const totalFailures = missions.filter(m => m.outcome === 'Failure').length;
    const overallRate = (((missions.length - totalFailures) / missions.length) * 100).toFixed(1);
    if (totalFailures > 0) {
      list.push({
        type: 'rate',
        title: 'Reliability & Flight Anomaly Baseline',
        description: `Subset maintains a ${overallRate}% mission success rate. ${totalFailures.toLocaleString()} anomalies cataloged across the selected parameter envelope.`,
        highlight: `${overallRate}% Success (${totalFailures} Failures)`,
        sentiment: parseFloat(overallRate) > 90 ? 'positive' : 'warning'
      });
    }

    // 6. Temporal Growth Acceleration
    if (missions.length >= 20) {
      const minYear = Math.min(...missions.map(m => m.year));
      const maxYear = Math.max(...missions.map(m => m.year));
      const midYear = Math.floor((minYear + maxYear) / 2);

      const earlyCount = missions.filter(m => m.year <= midYear).length;
      const lateCount = missions.filter(m => m.year > midYear).length;
      const growthRatio = ((lateCount / (earlyCount || 1))).toFixed(2);

      list.push({
        type: 'trend',
        title: 'Temporal Cadence Trajectory',
        description: `Spanning ${minYear} to ${maxYear}. Second half (${midYear + 1}–${maxYear}) accounted for ${lateCount.toLocaleString()} flights vs ${earlyCount.toLocaleString()} in the first half (${growthRatio}x growth factor).`,
        highlight: `${growthRatio}x Cadence Shift`,
        sentiment: parseFloat(growthRatio) >= 1 ? 'positive' : 'neutral'
      });
    }

    return list.slice(0, 6);
  }, [missions]);

  if (missions.length === 0) {
    return (
      <div className="p-4 rounded-xl border border-white/10 bg-[#0A1222] text-xs font-mono text-[#8798B3] text-center">
        No flight records match the current filter criteria. Adjust filters to generate statistical insights.
      </div>
    );
  }

  return (
    <div className="space-panel p-4 rounded-2xl border border-white/10 bg-[#0A1222]/90 space-y-3">
      <div className="flex items-center justify-between pb-2 border-b border-white/10">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#39D5F2]" />
          <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
            DYNAMIC DATA INSIGHTS ENGINE
          </h4>
        </div>
        <span className="text-[10px] font-mono text-[#8798B3]">
          CALCULATED FROM {missions.length.toLocaleString()} ACTIVE RECORDS
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {insights.map((item, idx) => (
          <div 
            key={idx}
            className="p-3 rounded-xl border border-white/5 bg-[#101B2D]/70 hover:border-[#39D5F2]/30 transition space-y-1.5 flex flex-col justify-between"
          >
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-[#39D5F2] uppercase tracking-wider font-semibold">
                  {item.title}
                </span>
                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded font-bold ${
                  item.sentiment === 'positive' 
                    ? 'bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30'
                    : item.sentiment === 'warning'
                    ? 'bg-[#F43F5E]/15 text-[#F43F5E] border border-[#F43F5E]/30'
                    : 'bg-white/10 text-white'
                }`}>
                  {item.highlight}
                </span>
              </div>
              <p className="text-xs text-[#EAF3FF] leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
