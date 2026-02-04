import fs from 'fs';
import path from 'path';
import OverviewCharts from './components/OverviewCharts';

interface YearlyData {
  Year: string;
  AvgIMC_M: number;
  AvgIMC_F: number;
  MinIMC_M: number;
  MinIMC_F: number;
  MaxIMC_M: number;
  MaxIMC_F: number;
}

interface MaxIMCAthlete {
  Year: string;
  Sex: string;
  Name: string;
  Sport: string;
  Event: string;
  IMC: number;
}

function loadCSVData(): YearlyData[] {
  const csvPath = path.join(process.cwd(), 'output', 'imc_by_year_sex.csv');
  const content = fs.readFileSync(csvPath, 'utf-8');
  const lines = content.split('\n').filter(line => line.trim());

  const data: YearlyData[] = [];
  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',');
    data.push({
      Year: values[0],
      AvgIMC_M: parseFloat(values[1]),
      AvgIMC_F: parseFloat(values[2]),
      MinIMC_M: parseFloat(values[3]),
      MinIMC_F: parseFloat(values[4]),
      MaxIMC_M: parseFloat(values[5]),
      MaxIMC_F: parseFloat(values[6]),
    });
  }

  return data;
}

function loadMaxIMCAthletes(): MaxIMCAthlete[] {
  const csvPath = path.join(process.cwd(), 'output', 'max_imc_by_year_sex.csv');
  const content = fs.readFileSync(csvPath, 'utf-8');
  const lines = content.split('\n').filter(line => line.trim());

  const data: MaxIMCAthlete[] = [];
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    const match = line.match(/^(\d+),([MF]),"([^"]+)","([^"]+)","([^"]+)",([0-9.]+)$/);
    if (match) {
      data.push({
        Year: match[1],
        Sex: match[2],
        Name: match[3],
        Sport: match[4],
        Event: match[5],
        IMC: parseFloat(match[6]),
      });
    }
  }

  return data;
}

export default function Home() {
  const data = loadCSVData();
  const maxIMCAthletes = loadMaxIMCAthletes();

  return <OverviewCharts data={data} maxIMCAthletes={maxIMCAthletes} />;
}
