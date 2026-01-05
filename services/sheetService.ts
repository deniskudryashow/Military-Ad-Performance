
import { DailyData, CreativeData, SourceData } from '../types';

const SHEET_ID = '1rXHuJs-MnaChdhub-FNAOAmTYcBLF37-HV_IgzKifC8';

const fetchCSV = async (sheetName: string) => {
  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheetName)}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Failed to fetch ${sheetName}`);
  const csvText = await response.text();
  return parseCSV(csvText, sheetName);
};

const parseCSV = (csv: string, sheetName: string) => {
  const lines = csv.split('\n').filter(line => line.trim() !== '');
  if (lines.length === 0) return [];

  const headers = lines[0].split(',').map(h => h.replace(/^"|"$/g, '').trim());
  
  const data = lines.slice(1).map(line => {
    // Basic CSV splitting that handles quoted strings containing commas
    const values: string[] = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"') inQuotes = !inQuotes;
      else if (char === ',' && !inQuotes) {
        values.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    values.push(current.trim());

    const obj: any = {};
    let totalImpressions = 0;
    let totalClicks = 0;

    headers.forEach((header, i) => {
      let val: any = values[i]?.replace(/^"|"$/g, '');
      
      // Convert to number if applicable
      if (val && !isNaN(val.replace(/[$,%]/g, ''))) {
        val = parseFloat(val.replace(/[$,%]/g, ''));
      }

      obj[header] = val;

      // Aggregation logic for Daily tab
      if (sheetName === 'Daily') {
        const lowerHeader = header.toLowerCase();
        if (lowerHeader.includes('impressions')) {
          totalImpressions += (typeof val === 'number' ? val : 0);
        }
        if (lowerHeader.includes('clicks')) {
          totalClicks += (typeof val === 'number' ? val : 0);
        }
      }
    });

    if (sheetName === 'Daily') {
      obj.TotalImpressions = totalImpressions;
      obj.TotalClicks = totalClicks;
    }

    return obj;
  });

  return data;
};

export const fetchAllDashboardData = async () => {
  try {
    const [daily, creatives, sources] = await Promise.all([
      fetchCSV('Daily'),
      fetchCSV('Creatives'),
      fetchCSV('Top sources')
    ]);

    return {
      daily: daily as DailyData[],
      creatives: creatives as CreativeData[],
      sources: sources as SourceData[]
    };
  } catch (err) {
    console.error('Error fetching sheet data:', err);
    throw err;
  }
};
