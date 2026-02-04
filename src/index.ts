import fs from 'fs';
import path from 'path';
import { parseCSV } from './csvParser';
import { processGoldAthletes } from './imcCalculator';
import { filterPhysicalSports } from './analyzer';
import { GoldAthleteIMC, YearlyIMCStats, SportYearlyIMCStats } from './types';

const csvPath = path.join(__dirname, '..', 'Olympic games v1.0.csv');
const outputDir = path.join(__dirname, '..', 'output');

function ensureOutputDir(): void {
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
}

function writeAthleteCSV(athletes: GoldAthleteIMC[], filePath: string): void {
  const header = 'Name,Sex,Sport,Event,Year,Height,Weight,IMC';
  const rows = athletes.map(a =>
    `"${a.Name}","${a.Sex}","${a.Sport}","${a.Event}",${a.Year},${a.Height},${a.Weight},${a.IMC}`
  );
  fs.writeFileSync(filePath, [header, ...rows].join('\n'));
}

function calculateYearlyStats(athletes: GoldAthleteIMC[]): YearlyIMCStats[] {
  const yearData = new Map<string, { M: number[]; F: number[] }>();

  for (const athlete of athletes) {
    if (!yearData.has(athlete.Year)) {
      yearData.set(athlete.Year, { M: [], F: [] });
    }
    const data = yearData.get(athlete.Year)!;
    if (athlete.Sex === 'M') {
      data.M.push(athlete.IMC);
    } else if (athlete.Sex === 'F') {
      data.F.push(athlete.IMC);
    }
  }

  const stats: YearlyIMCStats[] = [];

  for (const [year, data] of yearData) {
    const avgM = data.M.length > 0 ? data.M.reduce((a, b) => a + b, 0) / data.M.length : 0;
    const avgF = data.F.length > 0 ? data.F.reduce((a, b) => a + b, 0) / data.F.length : 0;
    const minM = data.M.length > 0 ? Math.min(...data.M) : 0;
    const minF = data.F.length > 0 ? Math.min(...data.F) : 0;
    const maxM = data.M.length > 0 ? Math.max(...data.M) : 0;
    const maxF = data.F.length > 0 ? Math.max(...data.F) : 0;

    stats.push({
      Year: year,
      AvgIMC_M: Math.round(avgM * 100) / 100,
      AvgIMC_F: Math.round(avgF * 100) / 100,
      MinIMC_M: Math.round(minM * 100) / 100,
      MinIMC_F: Math.round(minF * 100) / 100,
      MaxIMC_M: Math.round(maxM * 100) / 100,
      MaxIMC_F: Math.round(maxF * 100) / 100
    });
  }

  return stats.sort((a, b) => parseInt(a.Year) - parseInt(b.Year));
}

function writeYearlyStatsCSV(stats: YearlyIMCStats[], filePath: string): void {
  const header = 'Year,AvgIMC_M,AvgIMC_F,MinIMC_M,MinIMC_F,MaxIMC_M,MaxIMC_F';
  const rows = stats.map(s =>
    `${s.Year},${s.AvgIMC_M},${s.AvgIMC_F},${s.MinIMC_M},${s.MinIMC_F},${s.MaxIMC_M},${s.MaxIMC_F}`
  );
  fs.writeFileSync(filePath, [header, ...rows].join('\n'));
}

function calculateSportYearlyStats(athletes: GoldAthleteIMC[]): SportYearlyIMCStats[] {
  const sportYearSexData = new Map<string, number[]>();

  for (const athlete of athletes) {
    const key = `${athlete.Year}|${athlete.Sport}|${athlete.Sex}`;
    if (!sportYearSexData.has(key)) {
      sportYearSexData.set(key, []);
    }
    sportYearSexData.get(key)!.push(athlete.IMC);
  }

  const stats: SportYearlyIMCStats[] = [];

  for (const [key, imcValues] of sportYearSexData) {
    const [year, sport, sex] = key.split('|');
    const avg = imcValues.reduce((a, b) => a + b, 0) / imcValues.length;
    stats.push({
      Year: year,
      Sport: sport,
      Sex: sex,
      AvgIMC: Math.round(avg * 100) / 100,
      Count: imcValues.length
    });
  }

  return stats.sort((a, b) => {
    const yearDiff = parseInt(a.Year) - parseInt(b.Year);
    if (yearDiff !== 0) return yearDiff;
    const sportDiff = a.Sport.localeCompare(b.Sport);
    if (sportDiff !== 0) return sportDiff;
    return a.Sex.localeCompare(b.Sex);
  });
}

function writeSportYearlyStatsCSV(stats: SportYearlyIMCStats[], filePath: string): void {
  const header = 'Year,Sport,Sex,AvgIMC,Count';
  const rows = stats.map(s =>
    `${s.Year},"${s.Sport}",${s.Sex},${s.AvgIMC},${s.Count}`
  );
  fs.writeFileSync(filePath, [header, ...rows].join('\n'));
}

interface YearlyMaxIMCAthlete {
  Year: string;
  Sex: string;
  Name: string;
  Sport: string;
  Event: string;
  IMC: number;
}

function calculateYearlyMaxIMCAthletes(athletes: GoldAthleteIMC[]): YearlyMaxIMCAthlete[] {
  const yearSexData = new Map<string, GoldAthleteIMC>();

  for (const athlete of athletes) {
    const key = `${athlete.Year}|${athlete.Sex}`;
    const current = yearSexData.get(key);
    if (!current || athlete.IMC > current.IMC) {
      yearSexData.set(key, athlete);
    }
  }

  const results: YearlyMaxIMCAthlete[] = [];

  for (const [key, athlete] of yearSexData) {
    const [year, sex] = key.split('|');
    results.push({
      Year: year,
      Sex: sex,
      Name: athlete.Name,
      Sport: athlete.Sport,
      Event: athlete.Event,
      IMC: athlete.IMC
    });
  }

  return results.sort((a, b) => {
    const yearDiff = parseInt(a.Year) - parseInt(b.Year);
    if (yearDiff !== 0) return yearDiff;
    return a.Sex.localeCompare(b.Sex);
  });
}

function writeYearlyMaxIMCAthletesCSV(data: YearlyMaxIMCAthlete[], filePath: string): void {
  const header = 'Year,Sex,Name,Sport,Event,IMC';
  const rows = data.map(d =>
    `${d.Year},${d.Sex},"${d.Name}","${d.Sport}","${d.Event}",${d.IMC}`
  );
  fs.writeFileSync(filePath, [header, ...rows].join('\n'));
}

function main(): void {
  console.log('Loading Olympic data...');
  const athletes = parseCSV(csvPath);
  console.log(`Loaded ${athletes.length} athlete records`);

  console.log('Processing gold medalists...');
  const allGoldAthletesIMC = processGoldAthletes(athletes);
  console.log(`Found ${allGoldAthletesIMC.length} gold medalists with valid height/weight data`);

  console.log('Filtering physical sports only...');
  const goldAthletesIMC = filterPhysicalSports(allGoldAthletesIMC);
  console.log(`${goldAthletesIMC.length} athletes after excluding non-physical sports`);

  ensureOutputDir();

  const athleteOutputPath = path.join(outputDir, 'gold_athletes_imc.csv');
  writeAthleteCSV(goldAthletesIMC, athleteOutputPath);
  console.log(`Written: ${athleteOutputPath}`);

  console.log('Calculating yearly IMC stats by sex...');
  const yearlyStats = calculateYearlyStats(goldAthletesIMC);
  const yearlyOutputPath = path.join(outputDir, 'imc_by_year_sex.csv');
  writeYearlyStatsCSV(yearlyStats, yearlyOutputPath);
  console.log(`Written: ${yearlyOutputPath}`);

  console.log('Calculating sport yearly IMC stats...');
  const sportYearlyStats = calculateSportYearlyStats(goldAthletesIMC);
  const sportYearlyOutputPath = path.join(outputDir, 'imc_by_sport_year_sex.csv');
  writeSportYearlyStatsCSV(sportYearlyStats, sportYearlyOutputPath);
  console.log(`Written: ${sportYearlyOutputPath}`);

  console.log('Calculating yearly max IMC athletes...');
  const yearlyMaxAthletes = calculateYearlyMaxIMCAthletes(goldAthletesIMC);
  const yearlyMaxOutputPath = path.join(outputDir, 'max_imc_by_year_sex.csv');
  writeYearlyMaxIMCAthletesCSV(yearlyMaxAthletes, yearlyMaxOutputPath);
  console.log(`Written: ${yearlyMaxOutputPath}`);
}

main();
