# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This project analyzes BMI (IMC - Índice de Masa Corporal) data of Olympic gold medalists over time. It consists of two parts:
1. A data processing pipeline (TypeScript/Node) that parses Olympic CSV data and calculates IMC statistics
2. A Next.js visualization app that displays IMC trends by year and sex using Victory charts

## Commands

```bash
# Generate IMC data from Olympic CSV (outputs to /output directory)
npm run generate

# Run Next.js development server
npm run dev

# Build for production
npm run build
```

## Architecture

### Data Pipeline (`src/`)
- `csvParser.ts` - Parses the large Olympic CSV file with quote-aware parsing
- `imcCalculator.ts` - Filters gold medalists, validates measurements, calculates IMC
- `analyzer.ts` - Filters out non-physical sports (Art Competitions, Shooting, etc.)
- `index.ts` - Main entry point that orchestrates pipeline and writes output CSVs
- `types.ts` - TypeScript interfaces for athlete data and statistics

### Visualization (`app/`)
- `page.tsx` - Server component that loads CSV data from `/output/imc_by_year_sex.csv`
- `Chart.tsx` - Client component using Victory.js to render IMC charts (VictoryChart, VictoryLine, VictoryArea)
- Uses `VictoryTheme.material` for styling

### Data Flow
1. `npm run generate` processes `Olympic games v1.0.csv` → outputs to `/output/`
2. Next.js app reads `/output/imc_by_year_sex.csv` at build/request time
3. Chart displays yearly IMC averages with min/max ranges for men and women
