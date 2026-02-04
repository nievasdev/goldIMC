import fs from 'fs';
import { OlympicAthlete } from './types';

export function parseCSV(filePath: string): OlympicAthlete[] {
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');
  const headers = lines[0].split(',');
  const data: OlympicAthlete[] = [];

  for (let i = 1; i < lines.length; i++) {
    if (!lines[i].trim()) continue;

    const values: string[] = [];
    let current = '';
    let inQuotes = false;

    for (const char of lines[i]) {
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        values.push(current);
        current = '';
      } else {
        current += char;
      }
    }
    values.push(current);

    const row: Partial<OlympicAthlete> = {};
    headers.forEach((header, index) => {
      const key = header.trim() as keyof OlympicAthlete;
      row[key] = values[index]?.trim() || '';
    });
    data.push(row as OlympicAthlete);
  }

  return data;
}
