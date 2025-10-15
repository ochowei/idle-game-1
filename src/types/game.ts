export interface Upgrade {
  id: string;
  name: string;
  level: number;
  cost: number;
  baseCost: number;
  costMultiplier: number;
  type: "click" | "idle";
  baseEffect: number;
  description: string;
}

export type Upgrades = Record<string, Upgrade>;

export interface GameState {
  gears: number;
  totalGears: number;
  gearsPerClick: number;
  gearsPerSecond: number;
  upgrades: Upgrades;
  lastSave: number;
  lastTick: number;
  prestigeLevel: number;
}
