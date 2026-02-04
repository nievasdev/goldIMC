import fs from 'fs';
import path from 'path';
import CompareForm from '../components/CompareForm';

interface Athlete {
  Name: string;
  Sex: string;
  Sport: string;
  Event: string;
  Year: string;
  Height: number;
  Weight: number;
  IMC: number;
}

function loadAthletes(): Athlete[] {
  const csvPath = path.join(process.cwd(), 'output', 'gold_athletes_imc.csv');
  const content = fs.readFileSync(csvPath, 'utf-8');
  const lines = content.split('\n').filter(line => line.trim());

  const athletes: Athlete[] = [];
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    const match = line.match(/^"([^"]+)","([^"]+)","([^"]+)","([^"]+)",(\d+),([0-9.]+),([0-9.]+),([0-9.]+)$/);
    if (match) {
      athletes.push({
        Name: match[1],
        Sex: match[2],
        Sport: match[3],
        Event: match[4],
        Year: match[5],
        Height: parseFloat(match[6]),
        Weight: parseFloat(match[7]),
        IMC: parseFloat(match[8]),
      });
    }
  }

  return athletes;
}

export default function CompararPage() {
  const athletes = loadAthletes();

  return <CompareForm athletes={athletes} />;
}
