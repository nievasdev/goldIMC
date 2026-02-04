export interface OlympicAthlete {
  ID: string;
  Name: string;
  Sex: string;
  Age: string;
  Height: string;
  Weight: string;
  Team: string;
  NOC: string;
  Games: string;
  Year: string;
  Season: string;
  City: string;
  Sport: string;
  Event: string;
  Medal: string;
}

export interface GoldAthleteIMC {
  Name: string;
  Sex: string;
  Sport: string;
  Event: string;
  Year: string;
  Height: number;
  Weight: number;
  IMC: number;
}

export interface SportIMCStats {
  Sport: string;
  AverageIMC: number;
  AthleteCount: number;
  MinIMC: number;
  MaxIMC: number;
}

export interface YearlyIMCStats {
  Year: string;
  AvgIMC_M: number;
  AvgIMC_F: number;
  MinIMC_M: number;
  MinIMC_F: number;
  MaxIMC_M: number;
  MaxIMC_F: number;
}

export interface SportYearlyIMCStats {
  Year: string;
  Sport: string;
  Sex: string;
  AvgIMC: number;
  Count: number;
}
