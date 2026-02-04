import fs from 'fs';
import path from 'path';
import SportCharts from '../components/SportCharts';

interface SportYearlyData {
  Year: string;
  Sport: string;
  Sex: string;
  AvgIMC: number;
  Count: number;
}

function loadSportYearlyData(): SportYearlyData[] {
  const csvPath = path.join(process.cwd(), 'output', 'imc_by_sport_year_sex.csv');
  const content = fs.readFileSync(csvPath, 'utf-8');
  const lines = content.split('\n').filter(line => line.trim());

  const data: SportYearlyData[] = [];
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    const match = line.match(/^(\d+),"([^"]+)",([MF]),([0-9.]+),(\d+)$/);
    if (match) {
      data.push({
        Year: match[1],
        Sport: match[2],
        Sex: match[3],
        AvgIMC: parseFloat(match[4]),
        Count: parseInt(match[5]),
      });
    }
  }

  return data;
}

export default function DeportesPage() {
  const sportData = loadSportYearlyData();

  return <SportCharts sportData={sportData} />;
}
