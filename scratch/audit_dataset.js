const fs = require('fs');
const path = require('path');

const csvPath = path.join(__dirname, '..', 'data', 'global_space_missions_cleaned.csv');
const content = fs.readFileSync(csvPath, 'utf8');

function parseCSVLine(text) {
  const result = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"') {
      if (inQuotes && text[i+1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (c === ',' && !inQuotes) {
      result.push(cur.trim());
      cur = '';
    } else {
      cur += c;
    }
  }
  result.push(cur.trim());
  return result;
}

const lines = content.split(/\r?\n/).filter(l => l.trim().length > 0);
const headers = parseCSVLine(lines[0]);
console.log('Total lines (incl. header):', lines.length);
console.log('Total records:', lines.length - 1);
console.log('Headers count:', headers.length);
console.log('Headers:', headers);

const records = [];
for (let i = 1; i < lines.length; i++) {
  const vals = parseCSVLine(lines[i]);
  const row = {};
  headers.forEach((h, idx) => {
    row[h] = vals[idx] !== undefined ? vals[idx] : '';
  });
  records.push(row);
}

const colStats = {};
headers.forEach(h => {
  colStats[h] = { nullCount: 0, distinct: new Set(), sampleValues: [] };
});

records.forEach(r => {
  headers.forEach(h => {
    const v = r[h];
    if (v === '' || v === null || v === undefined) {
      colStats[h].nullCount++;
    } else {
      colStats[h].distinct.add(v);
      if (colStats[h].sampleValues.length < 5) {
        colStats[h].sampleValues.push(v);
      }
    }
  });
});

console.log('\n--- COLUMN STATS ---');
headers.forEach(h => {
  console.log(JSON.stringify({
    column: h,
    nulls: colStats[h].nullCount,
    valid: records.length - colStats[h].nullCount,
    unique: colStats[h].distinct.size,
    samples: colStats[h].sampleValues.slice(0, 3)
  }));
});

// Outcome counts
const outcomeCounts = {};
records.forEach(r => {
  outcomeCounts[r.outcome] = (outcomeCounts[r.outcome] || 0) + 1;
});
console.log('\nOutcome distribution:', outcomeCounts);

// Launch class counts
const classCounts = {};
records.forEach(r => {
  classCounts[r.launch_class] = (classCounts[r.launch_class] || 0) + 1;
});
console.log('\nLaunch class distribution:', classCounts);

// Year range
const years = records.map(r => parseInt(r.year)).filter(y => !isNaN(y));
console.log('\nYear range:', Math.min(...years), 'to', Math.max(...years));

// Date range
const dates = records.map(r => r.date).filter(d => d && d.length > 0).sort();
console.log('Date range (sorted strings):', dates[0], 'to', dates[dates.length - 1]);

// Numeric column statistics
const numericCols = ['year', 'payload_mass_t', 'apogee_km', 'perigee_km', 'inclination_deg', 'duration_days'];
console.log('\n--- NUMERIC STATS ---');
numericCols.forEach(col => {
  const nums = records.map(r => parseFloat(r[col])).filter(n => !isNaN(n));
  if (nums.length > 0) {
    const min = Math.min(...nums);
    const max = Math.max(...nums);
    const sum = nums.reduce((a, b) => a + b, 0);
    const mean = sum / nums.length;
    nums.sort((a, b) => a - b);
    const median = nums[Math.floor(nums.length / 2)];
    console.log(JSON.stringify({
      column: col,
      count: nums.length,
      nulls: records.length - nums.length,
      min: min,
      max: max,
      mean: Number(mean.toFixed(2)),
      median: median
    }));
  }
});

// Country distribution (top 15)
const countryCounts = {};
records.forEach(r => {
  countryCounts[r.launch_country] = (countryCounts[r.launch_country] || 0) + 1;
});
const sortedCountries = Object.entries(countryCounts).sort((a, b) => b[1] - a[1]);
console.log('\nTop 15 Launch Countries:', sortedCountries.slice(0, 15));

// Site Country vs Launch Country
const siteCountryCounts = {};
records.forEach(r => {
  siteCountryCounts[r.site_country] = (siteCountryCounts[r.site_country] || 0) + 1;
});
console.log('\nTop 10 Site Countries:', Object.entries(siteCountryCounts).sort((a, b) => b[1] - a[1]).slice(0, 10));

// Top 15 Agencies
const agencyCounts = {};
records.forEach(r => {
  agencyCounts[r.agency] = (agencyCounts[r.agency] || 0) + 1;
});
console.log('\nTop 15 Agencies:', Object.entries(agencyCounts).sort((a, b) => b[1] - a[1]).slice(0, 15));

// Top 15 Launch Vehicles
const vehicleCounts = {};
records.forEach(r => {
  vehicleCounts[r.launch_vehicle] = (vehicleCounts[r.launch_vehicle] || 0) + 1;
});
console.log('\nTop 15 Launch Vehicles:', Object.entries(vehicleCounts).sort((a, b) => b[1] - a[1]).slice(0, 15));

// Top 15 Launch Sites
const siteCounts = {};
records.forEach(r => {
  siteCounts[r.launch_site] = (siteCounts[r.launch_site] || 0) + 1;
});
console.log('\nTop 15 Launch Sites:', Object.entries(siteCounts).sort((a, b) => b[1] - a[1]).slice(0, 15));
