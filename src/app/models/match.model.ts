
export interface Match {
  id: string;
  matchNumber: number;
  matchType: 'qualification' | 'semifinal' | 'final';
  redAlliance: Alliance;
  blueAlliance: Alliance;
  timestamp: Date;
  completed: boolean;
}

export interface Alliance {
  team1: number;
  team2: number;
  score: number;
  autoPoints: number;
  teleopPoints: number;
  endgamePoints: number;
  penaltyPoints: number;
}

export interface ScoutingData {
  id: string;
  matchId: string;
  teamNumber: number;
  scoutName: string;
  timestamp: Date;
  
  // Pre-match
  startingPosition: 'left' | 'center' | 'right';
  
  // Autonomous Period (30 seconds)
  autoMobility: boolean;
  autoScoringElements: ScoringElement[];
  autoParking: boolean;
  
  // Teleop Period (2 minutes)
  teleopScoringElements: ScoringElement[];
  teleopDefense: DefenseRating;
  teleopSpeed: SpeedRating;
  
  // Endgame (30 seconds)
  endgameHang: HangResult;
  endgameParking: boolean;
  
  // Penalties and Fouls
  techFouls: number;
  fouls: number;
  yellowCard: boolean;
  redCard: boolean;
  
  // Additional Notes
  robotBroke: boolean;
  notes: string;
  
  // Overall Performance
  driverSkill: number; // 1-5 scale
  robotReliability: number; // 1-5 scale
}

export interface ScoringElement {
  type: 'sample' | 'specimen' | 'ascent';
  location: string;
  successful: boolean;
  timestamp: number; // seconds into period
}

export type DefenseRating = 'none' | 'poor' | 'average' | 'good' | 'excellent';
export type SpeedRating = 'slow' | 'average' | 'fast' | 'very-fast';
export type HangResult = 'none' | 'failed' | 'low' | 'high' | 'assisted';

