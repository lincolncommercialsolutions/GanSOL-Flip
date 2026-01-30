export enum MatchStatus {
  WAITING = "waiting",
  READY = "ready",
  FLIPPING = "flipping",
  FINISHED = "finished",
}

export interface Player {
  publicKey: string;
  stake: number;
  ready: boolean;
}

export interface GameState {
  status: MatchStatus;
  players: Player[];
  stake: number;
  winner?: string;
  winAmount?: number;
}
