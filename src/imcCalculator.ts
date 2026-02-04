import { OlympicAthlete, GoldAthleteIMC } from './types';

export function calculateIMC(heightCm: number, weightKg: number): number {
  const heightM = heightCm / 100;
  return weightKg / (heightM * heightM);
}

export function filterGoldMedalists(athletes: OlympicAthlete[]): OlympicAthlete[] {
  return athletes.filter(athlete => athlete.Medal === 'Gold');
}

export function hasValidMeasurements(athlete: OlympicAthlete): boolean {
  const height = parseFloat(athlete.Height);
  const weight = parseFloat(athlete.Weight);
  return !isNaN(height) && !isNaN(weight) && height > 0 && weight > 0;
}

export function processGoldAthletes(athletes: OlympicAthlete[]): GoldAthleteIMC[] {
  const goldMedalists = filterGoldMedalists(athletes);
  const validAthletes = goldMedalists.filter(hasValidMeasurements);

  return validAthletes.map(athlete => {
    const height = parseFloat(athlete.Height);
    const weight = parseFloat(athlete.Weight);
    const imc = calculateIMC(height, weight);

    return {
      Name: athlete.Name,
      Sex: athlete.Sex,
      Sport: athlete.Sport,
      Event: athlete.Event,
      Year: athlete.Year,
      Height: height,
      Weight: weight,
      IMC: Math.round(imc * 100) / 100
    };
  });
}
