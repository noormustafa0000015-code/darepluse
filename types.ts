
export type GameState = 'setup' | 'playing' | 'result' | 'rules';

export type PromptType = 'truth' | 'dare';

export type GameMode = 'friends' | 'couples' | 'party' | 'kids' | 'surprise';

export interface Player {
  id: string;
  name: string;
  score: number;
}

export interface GameContext {
  players: Player[];
  currentPlayerIndex: number;
  currentPrompt: string | null;
  currentType: PromptType | null;
  mode: GameMode;
}
