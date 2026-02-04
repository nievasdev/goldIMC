import { GoldAthleteIMC, SportIMCStats } from './types';

export const EXCLUDED_SPORTS = [
  'Art Competitions',
  'Shooting',
  'Archery',
  'Curling',
  'Equestrianism',
  'Golf',
  'Bobsleigh'
];

export function filterPhysicalSports(athletes: GoldAthleteIMC[]): GoldAthleteIMC[] {
  return athletes.filter(athlete => !EXCLUDED_SPORTS.includes(athlete.Sport));
}

export function analyzeIMCBySport(athletes: GoldAthleteIMC[]): SportIMCStats[] {
  const filteredAthletes = athletes.filter(
    athlete => !EXCLUDED_SPORTS.includes(athlete.Sport)
  );

  const sportGroups = new Map<string, number[]>();

  for (const athlete of filteredAthletes) {
    const imcList = sportGroups.get(athlete.Sport) || [];
    imcList.push(athlete.IMC);
    sportGroups.set(athlete.Sport, imcList);
  }

  const stats: SportIMCStats[] = [];

  for (const [sport, imcValues] of sportGroups) {
    const sum = imcValues.reduce((a, b) => a + b, 0);
    const average = sum / imcValues.length;
    const min = Math.min(...imcValues);
    const max = Math.max(...imcValues);

    stats.push({
      Sport: sport,
      AverageIMC: Math.round(average * 100) / 100,
      AthleteCount: imcValues.length,
      MinIMC: Math.round(min * 100) / 100,
      MaxIMC: Math.round(max * 100) / 100
    });
  }

  return stats.sort((a, b) => a.AverageIMC - b.AverageIMC);
}
