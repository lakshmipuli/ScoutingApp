export interface Team {
  number: number;
  name: string;
  school?: string;
  city?: string;
  state?: string;
  country?: string;
  rookieYear?: number;
}

export interface TeamStats {
  teamNumber: number;
  matchesPlayed: number;
  averageScore: number;
  highScore: number;
  autoPoints: number;
  teleopPoints: number;
  endgamePoints: number;
  penaltyPoints: number;
  winRate: number;
}
